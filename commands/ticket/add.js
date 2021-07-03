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

    if (ticket.type !== "support") {
        return message.channel.send(new MessageEmbed().setColor("RED").setTitle("Error").setDescription("You cannot add users to this type of ticket."));
    }

    let member = message.mentions.members.first();

    if (!member) {
        return message.channel.send(new MessageEmbed().setColor("RED").setTitle("Error").setDescription("You must provide a member to add to this ticket!"));
    }

    message.channel.createOverwrite(member.id, {
        VIEW_MESSAGES: true,
        SEND_MESSAGES: true
    }).then(() => {
        message.react("✅");
    }).catch((e) => {
        console.log(e);
        return message.channel.send(new MessageEmbed().setColor("RED").setTitle("Error").setDescription("Could not add the user to this channel."));
    })

}
module.exports.help = {
    name: "add",
    category: "ticket",
    usage: ";add"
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