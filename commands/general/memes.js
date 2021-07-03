const { Message, MessageEmbed } = require('discord.js')
const randomPuppy = require("random-puppy")
const Colors = require("../../colors.json")
const fetch = require("node-fetch")
const Messages = require("../../messages.json")

module.exports.run = async(bot, message, args) => {

    const data = await fetch("https://meme-api.herokuapp.com/gimme").then(res => res.json());

    const embed = new MessageEmbed()
        .setFooter(message.author.username)
        .setTitle(data.title)
        .setColor(`#1b2b41`)
        .setDescription(`${Messages.Memes.failed} (${data.url})`)
        .setImage(`${data.url}`)
        .setTimestamp();

    message.delete()
    message.channel.send(embed);
}
module.exports.help = {
    name: "Memes",
    category: "Fun",
    aliases: ['Memes', 'memes', 'meme', ]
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