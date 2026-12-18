# Samriddhi-yapping-bot ☕

A small Slack bot for the `#samriddhi-yapping` channel, built with TypeScript and Slack Bolt.

## Deploy from a phone (no terminal required)

1. Upload these project files to a GitHub repository (the files must be at the repository root).
2. Open https://render.com/ in your browser and sign in with GitHub.
3. Choose **New → Blueprint** and select this repository. Render reads `render.yaml` and creates the service.
4. In the Render service dashboard, open **Environment** and add:
   - `SLACK_BOT_TOKEN` — your Slack Bot User OAuth Token (`xoxb-...`)
   - `SLACK_SIGNING_SECRET` — from Slack app Basic Information → App Credentials
5. Save; Render will build and deploy the bot. Copy the service URL, e.g. `https://your-service.onrender.com`.
6. In Slack API app settings, open **Event Subscriptions** → Enable Events.
7. Set Request URL to `https://your-service.onrender.com/slack/events`. Bolt handles Slack's URL verification.
8. Subscribe to bot events `app_mention` and `message.channels`, then save.
9. In **OAuth & Permissions**, add scopes `chat:write`, `app_mentions:read`, and `channels:history`, then reinstall the app to your workspace.
10. In your Slack channel, invite the bot with `/invite @Samriddhi-yapping-bot` and mention it or try hello/coffee/help.

## Important
- Never commit `.env` or publish bot tokens/signing secrets.
- Keep the bot token and signing secret private. If either was exposed, rotate it in Slack.
- Free hosting may sleep or have limits, so it may not respond instantly at all times.
- This deploy flow uses Render; it is not automatically deployed until you connect the GitHub repo and add secrets in Render.
