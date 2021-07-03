const { MessageEmbed } = require("discord.js");

module.exports = async function ask(channel, user, question, current, max, { time = 30000 } = {}) {
    channel.send(new MessageEmbed().setColor("GREEN").setAuthor("Question " + current + "/" + max).setDescription(question).setFooter(user.username, user.displayAvatarURL()));
    const filter = res => {
        return res.author.id === user.id;
    };
    const col = await channel.awaitMessages(filter, { max: 1 });
    if (!col.size)
        return 0;
    return { response: col.first().content, current: current };
}