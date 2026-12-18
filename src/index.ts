import "dotenv/config";
import { App } from "@slack/bolt";

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;
const port = Number(process.env.PORT ?? 3000);

if (!token || !signingSecret) {
  console.error("Missing SLACK_BOT_TOKEN or SLACK_SIGNING_SECRET environment variable.");
  process.exit(1);
}

const app = new App({ token, signingSecret, port });

app.event("app_mention", async ({ event, say }) => {
  await say({
    text: "heyyyy <@" + event.user + "> ☕ welcome to the yapping zone! Say hi, mention coffee, or ask me for help.",
    thread_ts: event.ts
  });
});

app.message(async ({ message, say }) => {
  if (!("text" in message) || !message.text || ("subtype" in message && message.subtype)) return;
  const text = message.text.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    await say("heyyyyy :wave: welcome to the yapping zone ☕");
  } else if (text.includes("coffee")) {
    await say("coffee + yapping = elite combo ☕");
  } else if (text.includes("help")) {
    await say("I'm Samriddhi-yapping-bot! Mention me, say hi, or bring up coffee :D");
  }
});

(async () => {
  await app.start();
  console.log(`Samriddhi-yapping-bot is running on port ${port}`);
})();
