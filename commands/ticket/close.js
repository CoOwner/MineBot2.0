const { Message, MessageEmbed } = require('discord.js')
const randomPuppy = require("random-puppy")
const Colors = require("../../colors.json")
const fetch = require("node-fetch")
const Messages = require("../../messages.json")
const Ticket = require('../../models/TicketModule')

module.exports.run = async(client, message, args) => {
    let ticket = await Ticket.findOne({ channel: message.channel.id });

    if (ticket == null) {
        message.channel.send(new MessageEmbed().setColor("RED").setTitle("Error").setDescription("This command can be only used in tickets."));
        return;
    }

    message.channel.send(new MessageEmbed().setColor("GREEN").setTitle("Closing ").setDescription("this ticket is closing in 5s"));
    setTimeout(async() => {
        await message.channel.delete();
        await ticket.deleteOne();
    }, 5000);
}
module.exports.help = {
    name: "close",
    category: "ticket",
    usage: ";close"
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