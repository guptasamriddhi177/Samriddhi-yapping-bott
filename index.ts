import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.message(async ({ message, say }) => {
  if ("subtype" in message && message.subtype) return;

  const text = "text" in message ? message.text?.toLowerCase() ?? "" : "";

  if (text.includes("hello") || text.includes("hi")) {
    await say("heyyyyy :wave: welcome to the yapping zone ☕");
  } else if (text.includes("coffee")) {
    await say("coffee + yapping = elite combo ☕");
  } else if (text.includes("help")) {
    await say("I'm Samriddhi-yapping-bot! Say hi, mention coffee, or just start yapping :D");
  }
});

(async () => {
  await app.start(Number(process.env.PORT) || 3000);
  app.logger.info("Samriddhi-yapping-bot is running!");
})();
