# motosol

This is an [eve](https://eve.dev) agent bootstrapped with [`eve init`](https://eve.dev/docs/reference/cli#eve-init).

## Getting started

First, run the development server:

```bash
eve dev
```

The development TUI opens an interactive session where you can send messages to your agent.

Start by editing `agent/instructions.md` to define the agent's identity, purpose, tone, and response guidelines. Configure its model and runtime behavior in `agent/agent.ts`.

Add capabilities under `agent/`, including tools, connections, channels, skills, subagents, and schedules. eve reloads your changes as you work.

## Learn more

To learn more about eve, explore these resources:

- [eve documentation](https://eve.dev/docs) — learn about eve's features and authoring APIs.
- [Build an Agent tutorial](https://eve.dev/docs/tutorial/first-agent) — build and deploy an agent step by step.
- [eve on GitHub](https://github.com/vercel/eve) — view the source and contribute.

## Self-hosting

Set `HF_TOKEN` to a Hugging Face fine-grained access token with Inference Providers permission, then run `eve build`, `next build`, and `next start` with Node.js 24. The build requires a running Docker daemon to configure the sandbox; the runtime must also be able to access Docker. Persist `.eve/.workflow-data` and use a single agent process with the default workflow backend. See the [eve self-hosting guide](https://eve.dev/docs/guides/deployment/self-hosting) for sandbox and proxy configuration.

The chat is public: visitors can consume Workers AI resources and anyone with a session URL can access that session. Add rate limits and avoid using it for sensitive conversations. Cloudflare account management is disabled.
