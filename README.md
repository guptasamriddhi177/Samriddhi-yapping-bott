# Samriddhi Yapping Bot

Because Slack could use a little more yapping.

So basically, this is my little Slack bot project. The idea is pretty simple: make something that adds a bit of personality to an otherwise boring workspace. Think coffee conversations, random replies, and eventually a bot you can actually yap with.

It's still a work in progress, but hey, we all start somewhere.

## What it does rn

Nothing too crazy yet, but here's what works:

- **Hello:** Say hello and it'll say it back.
- **Coffee:** Mention coffee and get a coffee-related response.
- **Help:** Ask for help and it'll tell you what it can do.
- **Mentions:** Tag the bot and it'll reply to you in a thread.

Pretty basic for now. More features are definitely on the way.

## Built with

- TypeScript
- Node.js
- Slack Bolt
- Slack API
- dotenv

## Wanna run it yourself?

Sure, here's how.

### 1. Clone the repo

    git clone https://github.com/guptasamriddhi177/Samriddhi-yapping-bott.git
    cd Samriddhi-yapping-bott

### 2. Install everything

    npm install

### 3. Add your environment variables

Create a `.env` file in the root folder and add:

    SLACK_BOT_TOKEN=your_bot_token
    SLACK_SIGNING_SECRET=your_signing_secret
    PORT=3000

Obviously, replace the placeholders with your actual credentials. And please don't push your `.env` file to GitHub. Keep those secrets private.

### 4. Run the bot

    npm start

And you're good to go.

## What's the plan?

I want to turn this into more of a coffee-shop-style bot with stuff like:

- Random coffee messages
- AI-powered conversations
- A place to dump your random thoughts
- Rant mode
- Mood check-ins
- Random quotes
- More fun interactions

These are ideas for upcoming updates, not features that are already working.

## The whole point

I didn't want to make another bot that just sits there waiting for commands and gives boring replies. I want this one to have some personality.

It's a small project rn, but there's definitely more I wanna do with it.

Made by Samriddhi.
