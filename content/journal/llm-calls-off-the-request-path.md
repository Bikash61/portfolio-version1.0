---
title: "Moving LLM calls off the request path with Celery"
description: "Why my AI Meeting Analyzer enqueues transcript analysis instead of calling the model inside the upload request, and what that costs."
date: "2026-12-22"
tags: ["Architecture", "Django", "Celery", "AI engineering"]
draft: false
---

My [AI Meeting Analyzer](/work/ai-meeting-analyzer) takes a meeting transcript and returns a summary, decisions, action items with owners, sentiment, keywords and a speaker timeline. The interesting engineering question wasn't the prompt. It was **where the model call should run**.

## The naive version

The simplest design calls the model inside the upload endpoint: receive the transcript, call the LLM, save the result, return it. It's easy to write and easy to reason about.

It also has three problems:

1. **Latency is out of your control.** A long transcript can take many seconds to analyse. That holds a web worker (and the user's browser tab) hostage the whole time.
2. **Failures surface in the wrong place.** If the model provider times out, the *upload* fails, even though the transcript itself was perfectly valid.
3. **Retries are awkward.** Retrying inside an HTTP request multiplies the wait time for the user.

## What I built instead

The upload endpoint now does the cheap, reliable work: it validates the input, stores the meeting and **enqueues a Celery task**. Redis is the broker, and a separate worker process picks the task up.

The task moves the meeting through a small set of states (`processing`, then `completed` or `failed`). It's declared with `max_retries=3` and a 60-second retry delay, so a transient provider error doesn't lose the job. On the frontend, the meeting page polls until insights exist and then stops.

Two other decisions made this design work well:

- **Structured output.** The prompt specifies an exact JSON schema, the API call uses JSON response mode, and temperature is low. The result is saved as relational rows (an insight plus individual action items), so action items can be ticked off and queried rather than living inside a text blob.
- **Graceful degradation.** If there's no API key or the call fails, the service generates local fallback insights so the app stays usable in development and demos.

## The trade-offs

This isn't free, and I think it's worth being explicit about the costs:

- **More moving parts.** Redis and a Celery worker are two more things to deploy, monitor and keep healthy. In Docker Compose I added health checks so the API only starts once PostgreSQL and Redis are ready.
- **Polling is a compromise.** It's simple and works everywhere, but server-sent events or WebSockets would be more efficient at scale.
- **Fallbacks can hide outages.** A fallback result that looks like a real one can mask a broken integration. If I took this to production, I'd mark fallback results clearly in the UI and alert on them.
- **Enqueue failures need a path too.** Re-reading the code, I found that if enqueueing itself fails (for example, Redis is down), the upload view swallows the exception and the meeting stays in its initial `uploading` state forever. The fix is to mark it `failed`, or fall back to processing inline, and log loudly either way. Async designs move failure handling around rather than removing it.

## What I'd take to other projects

The general rule I took from this: **keep slow, unreliable work out of the request–response cycle**, and design the data model so that work can be retried safely. It applies to LLM calls, but also to email, PDF generation, imports and third-party APIs.
