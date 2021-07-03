const Suggestion = require("../models/Suggestion");
const Messages = require("../messages.json")
const settings = require("../settings.json");
const Ticket = require("../models/TicketModule");
const { Types } = require("mongoose");
const { MessageEmbed } = require("discord.js");
const { ask } = require("../utils/question");

module.exports = async(bot, reaction, user) => {
    if (user.id === bot.user.id) return;
    if (settings.TicketsConfig.TicketChannel[0] === reaction.message.channel.id && settings.TicketsConfig.TicketChannel[1] === reaction.message.id) {
        // It's the channel inside of the config, and it's the message.
        if (!(['🎫', '📖'].includes(reaction.emoji.name))) return;
        reaction.users.remove(user);

        let type = reaction.emoji.name === "📖" ? "apply" : "support";
        let openTicket = await Ticket.findOne({ type });
        if (openTicket != null) {
            let channel = bot.channels.cache.get(openTicket.channel);
            if (channel != null)
                channel.send(user.toString()).then(m => m.delete());
            return;
        }

        reaction.message.guild.channels.create(type + `-${user.username}`, { type: "text", permissionOverwrites: [{ id: reaction.message.guild.roles.everyone, deny: ['VIEW_CHANNEL'] }, { id: user.id, allow: ['VIEW_CHANNEL'] }, { id: "850873905051992125", allow: ['VIEW_CHANNEL'] }] }).then(async c => {
            let ticket = await new Ticket({ _id: Types.ObjectId(), type, creator: user.id, channel: c.id }).save();
            c.send(new MessageEmbed().setColor("GREEN").setDescription("Thank you for opening a ticket!\n\nFeel free to discuss whenever you please, and we will be with you as soon as possible.").setThumbnail(user.displayAvatarURL({ dynamic: true })));
            if (type === "apply") {
                require("./../models/support_ticket").execute(c, user, ticket, settings.SteamworksMadeThis.Questions);
            }
        });

        return;
    }
    if (reaction.message.channel.name === "suggestions") return;
    if (reaction.message.embeds.length >= 1) {
        let embed = reaction.message.embeds[0];
        if (embed.footer != null && embed.footer.text != undefined) {
            let suggestion = await Suggestion.findOne({ uuid: embed.footer.text });
            if (suggestion != null) {
                let approved = reaction.emoji.name === "✅";

                suggestion.set("pending", false);
                suggestion.set("approved", approved);
                if (approved) {
                    suggestion.set("acceptedModerator", user.id);
                    suggestion.set("approvedAt", new Date().getTime());
                }

                reaction.message.delete();

                bot.channels.fetch(suggestion.get("channel")).then(async c => {
                    if (c.type !== 'text') return;
                    let message = await c.messages.fetch(suggestion.get("message"));
                    if (!message) {
                        reaction.message.delete();
                        suggestion.delete();
                    } else {
                        if (message.embeds.length >= 1) {
                            let embed = message.embeds[0];
                            embed.setColor(approved ? "GREEN" : "RED");
                            embed.setAuthor(approved ? `${Messages.Suggestion.Approved}` : `${Messages.Suggestion.Denied}`);
                            embed.setTimestamp()
                            embed.setFooter(`${Messages.Suggestion.Footer} ` + (approved ? "Approved" : "Denied"), user.displayAvatarURL({ dynamic: true }));
                            message.edit(embed);

                        } else {
                            reaction.message.delete();
                            suggestion.delete();
                        }
                    }
                })

                suggestion.save();

            }
        }
    }
}