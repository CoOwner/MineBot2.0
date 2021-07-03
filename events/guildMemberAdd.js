const  { MessageEmbed } =  require("discord.js");

module.exports = async(client, message, bot) => {

    client.on('guildMemberAdd', (guildMember) => {
        guildMember.addRole(guildMember.guild.roles.find(role => role.name === "Member"));
    });

    bot.channels.cache.get(`850873910731604010`).send(new MessageEmbed()
        .setColor(`#1b2b41`)
        .setTitle(":crossed_swords: Welcome to the MineRIP Network.")
        .setDescription(`Welcome <@${member.id}> to the **MineRIP Network**. \n \n **Information** \n \n :globe_with_meridians: **»|** IP: mine.rip \n :shopping_cart: **»|** Store: store.mine.rip \n :microphone: **»|** TS: ts.mine.rip \n :bird: **»|** Twitter: twitter.com/theminerip`)
        .setFooter(member.guild.name, member.guild
            .iconURL({ dynamic: true })));
}