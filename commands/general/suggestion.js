const { MessageEmbed } = require("discord.js");
const { Types } = require("mongoose");
const Colors = require("../../colors.json")

const Messages = require("../../messages.json")
const BotSettings = require("../../settings.json")
const Suggestion = require("../../models/Suggestion");

module.exports.run = async(bot, message, args) => {

    if (!args.length) {
        if (!args.length) return bot.error(message, `Invalid usage! Usage: ;suggest [suggestions]`)
    }
    let channel = message.guild.channels.cache.find((x) => (x.name === `${BotSettings.Guild.SuggestChannel}` || x.name === `${BotSettings.Guild.SuggestChannel}`))
    let channelAdmin = message.guild.channels.cache.find(x => x.name === `${BotSettings.Guild.SuggestAddminChannel}`);

    if (!channel) {
        return bot.error(message, `${Messages.Suggestion.NoChannel}`)
    }
    if (!channelAdmin) {
        return bot.error(message, `${Messages.Suggestion.NoAdminChannel}`)
    }
    let embed = new MessageEmbed()
        .setAuthor("Suggestion: " + message.author.tag, message.author.avatarURL())
        .setColor("RANDOM")
        .setDescription(args.join(" "))
        .setTimestamp()

    let uuid = "";
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (let i = 0; i < 8; i++) {
        uuid += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    channel.send(embed).then(m => {
        m.react("✅")
        m.react("❌")
        channelAdmin.send(embed.setFooter(uuid)).then(m1 => {
            m1.react("✅")
            m1.react("❌")
            message.delete()

            //   module.exports = mongoose.model("suggestion", mongoose.Schema({
            //     _id: mongoose.Types.ObjectId,
            //     uuid: String,
            //     message: String,
            //     channel: String,
            //     pending: Boolean,
            //     approved: Boolean,
            //     suggestedBy: String,
            //     acceptedModerator: String,
            //     addedAt: Number,
            //     approvedAt: Number
            // }), "suggestions");

            new Suggestion({ _id: Types.ObjectId(), uuid: uuid, message: m.id, channel: m.channel.id, pending: true, approved: false, suggestedBy: message.author.id, acceptedModerator: null, addedAt: new Date().getTime(), approvedAt: null }).save();
        })
    })

}

module.exports.help = {
    name: "suggest",
    description: "Makes a Suggestion",
    aliases: ["Suggestion"],
    category: "general"
}

module.exports.requirements = {
    userPerms: [],
    clientPerms: [],
    ownerOnly: false
}

module.exports.limits = {
    rateLimit: 2,
    cooldown: 1e4
}