const ms = require("ms")
const Colors = require("../../colors.json")
const BotSettings = require("../../settings.json")
const Messages = require("../../messages.json")

module.exports.run = async(client, message, args) => {
    if (!message.member.hasPermission('MANAGE_MESSAGES')) return client.error(message, `You do not have permission`);
    if (!args[0]) return client.error(message, `${Messages.GiveawayEnd.NoID}`)

    const giveaway = client.giveaways.giveaways.find((g) => g.messageID === args.join(" "))
    if (!giveaway) return client.error(message, `${Messages.GiveawayEnd.NoGiveaway}`)

    client.giveaways.edit(giveaway.messageID, {
        setEndTimestamp: Date.now()
    }).then(() => {
        message.channel.send(`Giveaway will end less then ${BotSettings.Giveaway.updateCountdownEvery / 1000} seconds`)
    }).catch(err => {
        // if(err.startWith(`Giveaway with message ID ${giveaway.messageID} is already ended`)) return bot.error(message, `this Giveaway has already ended`)
        console.log(err)
        return client.error(message, `${Messages.GiveawayEnd.Error}`)

    })

}

module.exports.help = {
    name: "gend",
    category: "giveaway",
    aliases: ['Giveawayend', 'gend']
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