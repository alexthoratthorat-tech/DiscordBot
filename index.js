const {
    Client,
    GatewayIntentBits,
    PermissionsBitField
} = require("discord.js");

require("dotenv").config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once("ready", () => {
    console.log(`${client.user.tag} Online!`);
});

client.on("messageCreate", async (message) => {

    if (message.author.bot) return;
    if (!message.guild) return;

    // Ignore Admins
    if (message.member.permissions.has(PermissionsBitField.Flags.Administrator)) return;

    // Detect links
    const linkRegex = /(https?:\/\/|www\.|discord\.gg\/|discord\.com\/invite\/)/i;

    if (!linkRegex.test(message.content)) return;

    try {

        // Delete the message
        await message.delete();

        // Give 5 minute timeout
        await message.member.timeout(
            5 * 60 * 1000,
            "Posted a prohibited link."
        );

        // Send warning message
        await message.channel.send(`
> 🚨 **AUTO MODERATION**

${message.author} posted a **prohibited link** and has been automatically timed out for **5 minutes**.

⚠️ Please follow the server rules.
🚫 Further violations may result in a **kick** or **ban**.
`);

    } catch (error) {
        console.error(error);
    }

});

client.login(process.env.TOKEN);