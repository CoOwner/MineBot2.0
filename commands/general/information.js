const d = require('discord.js')
let settings = require('../../settings.json')
exports.run = async (client, message, args) => {
    const embed = new d.MessageEmbed();
    embed.setDescription(`Welcome to Azurite Network! We are a small PotPvP Network based in the NA and EU Region.

**Address** - The server address for the test network is Azurite.cc`)
    message.channel.send({embed})
};
module.exports.help = {
  name: "information",
  description: "Server Information",
  aliases: ["info"],
  category: "general"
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