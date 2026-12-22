export const processSteps = [
  {
    n: '01',
    title: 'Understand the problem',
    text: 'Start from the outcome a user or business needs, not the feature request. Write down what “done” means.',
  },
  {
    n: '02',
    title: 'Research users & requirements',
    text: 'Talk to the people involved, map the workflow, and capture requirements and constraints before choosing tools.',
  },
  {
    n: '03',
    title: 'Design the architecture',
    text: 'Choose the simplest design that will hold up. Record decisions and trade-offs so they can be revisited.',
  },
  {
    n: '04',
    title: 'Build the application',
    text: 'Ship in small, reviewable increments across UI, API and data — keeping the main branch deployable.',
  },
  {
    n: '05',
    title: 'Test & validate',
    text: 'Automated checks in CI, manual testing of real flows, and validation with the people who will use it.',
  },
  {
    n: '06',
    title: 'Deploy to production',
    text: 'Repeatable, containerised deployments with configuration in the environment — never in the code.',
  },
  {
    n: '07',
    title: 'Monitor & improve',
    text: 'Watch how it behaves with real users, fix what breaks, and feed what you learn into the next iteration.',
  },
] as const
