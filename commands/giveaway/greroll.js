const ms = require("ms")
const Colors = require("../../colors.json")
const BotSettings = require("../../settings.json")
const Messages = require("../../messages.json")
module.exports.run = async(client, message, args) => {
    if (!message.member.hasPermission('MANAGE_MESSAGES')) return client.error(message, `You do not have permission`);

    if (!args[0]) return client.error(message, `${Messages.GiveawayReroll.NoID}`)

    const giveaway = client.giveaways.giveaways.find((g) => g.messageID === args[0]);
    if (!giveaway) return client.error(message, `${Messages.GiveawayReroll.NoGiveaway}`)

    client.giveaways.reroll(giveaway.messageID)
        .then(() => {
            return client.success(message, `${Messages.GiveawayReroll.Rerolled}`);
        })
        .catch(err => {
            console.log(err)
        })

}

module.exports.help = {
    name: "greroll",
    category: "giveaway",
    aliases: ['greroll']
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