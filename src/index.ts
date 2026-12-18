import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if(event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome to the crew, <@${event.user}>`)
        }
    });

    app.message(/^!flip$/i, async ({ say }) => {
        const result = Math.random() < 0.5 ? "Heads" : "Tails";
        await say(`The coin landed on... *${result}*!`);
    });

    const quotes = [
        "Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time. — Thomas A. Edison",
        "It does not matter how slowly you go as long as you do not stop. — Confucius",
        "The way to get started is to quit talking and begin doing. — Walt Disney",
        "Problems are not stop signs, they are guidelines. — Robert H. Schuller",
        "Aim for the moon. If you miss, you may hit a star. — W. Clement Stone",
        "When something is important enough, you do it even if the odds are not in your favor. — Elon Musk",
        "Keep your eyes on the stars, and your feet on the ground. — Theodore Roosevelt"
    ];

    app.message(/^!motivate$/i, async ({ say }) => {
        const quote = quotes[Math.floor(Math.random() * quotes.length)];
        await say(`A little reminder from Sputnik:\n\n"${quote}"`);
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!')
})();