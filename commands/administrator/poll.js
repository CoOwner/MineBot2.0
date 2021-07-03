const Discord = require("discord.js")
module.exports.run = (client, message, args) => {
    let question = args.slice(0).join(" ");

    if (args.length === 0)
        return message.reply('**Invalid Format:** `;Poll <Question>`')

    const embed = new Discord.MessageEmbed()
        .setTitle("A Poll Has Been Started!")
        .setColor("#5599ff")
        .setDescription(`${question}`)
        .setFooter(`Poll Started By: ${message.author.username}`, `${message.author.avatarURL}`)

    message.channel.send({embed})
    message.react('👍')
        .then(() => message.react('👎'))
        .then(() => message.react('🤷'))
        .catch(() => console.error('Emoji failed to react.'));
}
module.exports.help = {
    name: "poll",
    description: "Create a poll",
    aliases: ["vote"],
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
