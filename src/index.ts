import "dotenv/config";
import { App } from "@slack/bolt";

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;
const port = Number(process.env.PORT ?? 3000);

if (!token || !signingSecret) {
  console.error("Missing Slack environment variables.");
  process.exit(1);
}

const app = new App({
  token,
  signingSecret,
});

// Reply when someone mentions the bot
app.event("app_mention", async ({ event, say }) => {
  await say({
    text: `Heyyy <@${event.user}>! Welcome to the yapping zone. Grab a coffee.`,
    thread_ts: event.ts,
  });
});

// Welcome new members to the channel
app.event("member_joined_channel", async ({ event, client, logger }) => {
  logger.info(`New member joined: ${event.user}`);

  try {
    await client.chat.postMessage({
      channel: event.channel,
      text: `Heyyy <@${event.user}>! You just made a peak decision.

Welcome to the yapping zone! Grab a coffee and get comfy.`,
    });

    logger.info("Welcome message sent!");
  } catch (error) {
    logger.error("Could not send welcome message:", error);
  }
});

// Say goodbye when a member leaves
app.event("member_left_channel", async ({ event, client, logger }) => {
  logger.info(`Member left: ${event.user}`);

  try {
    await client.chat.postMessage({
      channel: event.channel,
      text: `<@${event.user}> left us... this is devastating.`,
    });

    logger.info("Leave message sent!");
  } catch (error) {
    logger.error("Could not send leave message:", error);
  }
});

// Reply to simple messages
app.message(async ({ message, say }) => {
  if (!("text" in message) || !message.text) return;
  if ("subtype" in message && message.subtype) return;

  const text = message.text.toLowerCase();

  // Avoid duplicate replies when the bot is mentioned
  if (message.text.includes("<@")) return;

  if (/\b(hi|hello|hey)\b/.test(text)) {
    await say("Heyyyyy! Welcome to the yapping zone.");
  } else if (text.includes("coffee")) {
    await say("Coffee + yapping = elite combo.");
  } else if (text.includes("help")) {
    await say("I'm Samriddhi-yapping-bot! Say hi, mention coffee, or tag me.");
  }
});

// Start the bot
(async () => {
  await app.start(port);
  console.log(`Samriddhi-yapping-bot is running on port ${port}`);
})();
