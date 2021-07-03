const { Message, MessageEmbed } = require("discord.js");
const pagination = require('discord.js-pagination');
const db2 = require("quick.db")

module.exports.run = async(client, message, args) => {

    if (!message.member.hasPermission("MANAGE_GUILD")) {
        return bot.error(message, "You cant use that!")
    } else {
        if (!message.mentions.channels.first()) {
            return bot.error(message, "Please mention a channel!")
        }
        db2.set(`logs_${message.guild.id}`, message.mentions.channels.first().id)
        message.channel.send("Done!")
    }
}
module.exports.help = {
    name: "setlogs",
    category: "management",
    usage: ";setlogs"
}
module.exports.requirements = {
    userPerms: [],
    clientPerms: [],
    ownerOnly: false
}

module.exports.limits = {
    rateLimit: 5,
    cooldown: 1e4
}
