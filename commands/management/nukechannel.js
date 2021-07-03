const { Message, MessageEmbed } = require('discord.js')
const Colors = require("../../colors.json")
const fetch = require("node-fetch")
const schema = require("../../models/reactions")
const Messages = require("../../messages.json")
const BotSettings = require("../../settings.json")

module.exports.run = async(bot, message, args) => {

    if (!message.member.hasPermission('MANAGE_CHANNELS')) return bot.error(message, `You do not have permission`);

    let filter = (m) => m.author.id === message.author.id
    message.channel.send(
        'Are you sure you want to nuke this channel? | Reply with Yes / No'
    )
    message.channel
        .awaitMessages(filter, {
            max: 1,
            time: 20000,
            errors: ['time'],
        })
        .then((message) => {
            message = message.first()
            if (
                message.content.toLowerCase() == 'yes' ||
                message.content.toLowerCase() == 'y'
            ) {
                let channel = bot.channels.cache.get(message.channel.id)
                let posisi = channel.position
                channel.clone().then((channel2) => {
                    channel2.setPosition(posisi)
                    channel.delete()
                    channel2.send(
                        ' **This Channel has Been Nuked!** | https://i.pinimg.com/originals/06/c3/92/06c392b847166a9a671bfcd590d8fff7.gif'
                    )
                })
            } else if (
                message.content.toLowerCase() == 'no' ||
                message.content.toLowerCase() == 'n'
            ) {
                return message.channel.send(':warning: | Nuking cancelled!')
            } else {
                return message.channel.send(`Invalid Response`)
            }
        })
}
module.exports.help = {
    name: "nukechannel",
    category: "management",
    usage: ";nuke"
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