---
title: "Writing the decision down: switching from Express to NestJS mid-design"
description: "How a short decision log made a stack change on my company platform project cheaper, and what the change actually cost."
date: "2026-12-22"
tags: ["Architecture", "NestJS", "Process"]
draft: false
---

On my [company platform project](/work/agency-platform) I started the way I try to start most things: with a Software Requirements Specification and a System Design Document, written **before** any application code.

The first design was a common one: a Next.js frontend, an Express API and MongoDB, as a monolithic backend with a decoupled frontend.

## The change

Before development started, the plan changed. The backend moved to **NestJS**, and AI features moved into a separate **Python service**. That turned a monolith into a small service architecture.

I recorded the change in a decision log next to the requirements: what changed, why, and what it affected. The reasoning was:

- **NestJS gives structure that Express leaves to you.** Modules, dependency injection, guards and pipes map directly onto the features in the spec (auth, blog, portfolio, leads, newsletter, resources). Each one became a self-contained module with its own controller, service, DTOs and schema.
- **A separate Python service for AI** lets those features use the Python ecosystem and be deployed and scaled independently of the core API.

## What it cost

Every architecture decision has a price, and writing it down forces you to name it:

- **More boilerplate and a learning curve.** Nest is more verbose than Express for small endpoints.
- **A network hop and another deployable.** The API now depends on a second service. I handled one failure mode explicitly: if the AI service is unreachable, the chat endpoint returns a friendly reply pointing to the contact page instead of an error.
- **Configuration across services.** It's easy to get service URLs wrong between local and containerised environments. In this project the AI service URL is still hard-coded to localhost, which is the first thing I'd fix.

## What the structure bought me

Some of the benefits only showed up later:

- **Security defaults in one place.** Helmet, a CORS allow-list from environment config, a global validation pipe that strips and rejects unknown fields, and a global rate limit are all set up in `main.ts` and the root module.
- **Testability.** Nest's testing utilities made it straightforward to unit-test services and controllers.
- **CI per service.** GitHub Actions lints, builds and tests each service independently.

## Why the log mattered

The decision log is a few paragraphs long. What it does is make the reasoning reviewable: by me in three months, or by a teammate who wonders why there are two backends. I'd rather defend a written trade-off than reverse-engineer one from the code.
