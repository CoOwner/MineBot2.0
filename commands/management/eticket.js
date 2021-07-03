const { MessageEmbed } = require('discord.js');
const pagination = require('discord.js-pagination');
const db2 = require("quick.db");
const settings = require("../../settings.json");
const { writeFileSync } = require("fs");

module.exports.run = async(client, message, args) => {
    if (!message.member.hasPermission('MANAGE_MESSAGES')) return bot.error(message, `You do not have permission`);
    message.channel.send(new MessageEmbed().setColor("RED").setTitle("Azurite Tickets").setDescription("🎫 = Support").setTimestamp().setFooter("AzuriteNetwork Support System")).then(async m => {
        await m.react("🎫");

        settings.TicketsConfig.TicketChannel = [m.channel.id, m.id];
        writeFileSync("../../settings.json", JSON.stringify(settings, null, 2));
    });
}
module.exports.help = {
    name: "eticket",
    category: "management",
    usage: ";eticket"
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