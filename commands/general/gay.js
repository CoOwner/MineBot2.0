const Discord = require("discord.js")
const c = require('../../settings.json');
module.exports.run = (client, message, args) => {
        const user = message.author;
        const taggedUser = message.mentions.users.first();
        let gayrater = Math.floor(Math.random() * 999)

        if(taggedUser) {
            let argsEmbed = new Discord.MessageEmbed()
                .setTitle("Gayrate Machine")
                .setColor(`"#FF69B4"`)
                .setDescription(`${taggedUser.username} is \`${gayrater}%\` gay! 🏳️‍🌈`)
                .setFooter(message.client.user.username, message.client.user.avatarURL())
            message.channel.send(argsEmbed).catch(e => {
                console.log(e)
            })
        }
    }

module.exports.help = {
    name: "gayrate",
    description: "Rate the gayness",
    aliases: ["howgayis"],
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
