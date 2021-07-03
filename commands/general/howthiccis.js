const Discord = require("discord.js")
module.exports.run = (client, message, args) => {
    const user = message.author;
    const taggedUser = message.mentions.users.first();
    let gayrater = Math.floor(Math.random() * 999)

    if(taggedUser) {
        let argsEmbed = new Discord.MessageEmbed()
            .setTitle("Thiccness Machine")
            .setColor("#039bff")
            .setDescription(`${taggedUser.username} is \`${gayrater}%\` Thicc! :weary:`)
            .setFooter(message.client.user.username, message.client.user.avatarURL())
        message.channel.send(argsEmbed).catch(e => {
            console.log(e)
        })
    }
}

module.exports.help = {
    name: "thiccrate",
    description: "Rate the thiccness",
    aliases: ["howthiccis"],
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
