const { MessageEmbed } = require("discord.js");
const Colors = require("../../colors.json")
const BotSettings = require("../../settings.json")
const Messages = require("../../messages.json")
const ms = require("ms")

module.exports.run = async(client, message, args) => {

    if (!message.member.hasPermission('MANAGE_MESSAGES')) return bot.error(message, `You do not have permission`);

    const invalid = message.mentions.channels.first()
    if (!invalid) return client.error(message, `Invalid usage! Usage: ;giveaway [Channel] [Time] [Winners] [Prize]`)

    const channel = message.mentions.channels.first()
    if (!channel) return client.error(message, `${Messages.GiveawayMSG.NoChannel}`)

    const duration = args[1]
    if (!duration) return client.error(message, `${Messages.GiveawayMSG.NoTime}`)

    const winners = args[2]
    if (!winners) return client.error(message, `${Messages.GiveawayMSG.NoWinners}`)

    const prize = args.slice(3).join(" ")
    if (!prize) return client.error(message, `${Messages.GiveawayMSG.NoPrize}`)

    client.giveaways.start(channel, {
        time: ms(duration),
        prize: prize,
        winnerCount: winners,
        hostedBy: `${BotSettings.Giveaway.hostedBy}` ? message.author : null,
        messages: {
            giveaway: (`${BotSettings.Giveaway.everyoneMention}` ? "@everyone\n" : '') + `${Messages.GiveawayMSG.embedstart}`,
            giveawayEnd: (`${BotSettings.Giveaway.everyoneMention}` ? "@everyone\n" : '') + `${Messages.GiveawayMSG.embedend}`,
            timeRemaining: (`${Messages.GiveawayMSG.Time}`),
            inviteToParticipate: (`${Messages.GiveawayMSG.inviteToParticipate}`),
            winMessage: (`${Messages.GiveawayMSG.winMessage}`),
            embedFooter: (`${Messages.GiveawayMSG.embedFooter}`),
            noWinner: (`${Messages.GiveawayMSG.noWinner}`),
            hostedBy: (`${Messages.GiveawayMSG.hostedBy}`),
            winners: (`${Messages.GiveawayMSG.winners}`),
            endedAt: (`${Messages.GiveawayMSG.endedAt}`),
            units: {
                seconds: "seconds",
                minutes: "minutes",
                hours: 'hours',
                days: 'days',
                pluralS: false
            }
        },

    })
    if (!args.length) return client.success(message, `Giveaway is startin in ${channel}`)
}

module.exports.help = {
    name: "giveaway",
    usage: ";giveaway",
    category: "giveaway",
    aliases: ['giveaway', 'gstart']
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