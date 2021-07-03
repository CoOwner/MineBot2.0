const  { MessageEmbed } =  require("discord.js");

module.exports = async(client, message, bot) => {

    client.on('guildMemberAdd', (guildMember) => {
        guildMember.addRole(guildMember.guild.roles.find(role => role.name === "Member"));
    });

    bot.channels.cache.get(`850873910731604010`).send(new MessageEmbed()
        .setColor(`#1b2b41`)
        .setTitle(":crossed_swords: Welcome to the Azurite Network.")
        .setDescription(`Welcome <@${member.id}> to the **Azurite Network**. \n \n **Information** \n \n :globe_with_meridians: **»|** IP: Azurite.cc \n :shopping_cart: **»|** Store: shop.azurite.cc \n :microphone: **»|** TS: ts.azurite.cc \n :bird: **»|** Twitter: twitter.com/AzuriteNetwork`)
        .setFooter(member.guild.name, member.guild
            .iconURL({ dynamic: true })));
}