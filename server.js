const { token, prefix } = require("./config");
const { Client, Collection } = require("discord.js");
const Enmap = require("enmap");
const { VultrexDB } = require("vultrex.db");
const ms = require("ms");
const fs = require('fs');
const { GiveawaysManager } = require('discord-giveaways');
const { suggestionsChannel, welcomeChannel, welcome, suggestion, announce, giveaway, reactionRoles, mutes, ban, voiceChannels, server, clearRoles } = require("./config.json");
const db2 = require('quick.db');
const Colors = require('./colors.json')
const messages = require('./messages.json')
const mongoose = require("mongoose");
const { settings } = require("cluster");
const Database = require("./settings.json")
const client = new Client({
    disableEveryone: true,
    disabledEvents: ["TYPING_START"]
})


const db = new VultrexDB({
    provider: "sqlite",
    table: "main",
    fileName: "main"
});
// giveaways lol
client.giveaways = new GiveawaysManager(client, {
    storage: './giveaways.json',
    updateCountdownEvery: 5000,
    embed: Colors.green,
    reaction: '🎉'
});

let then = db.connect().then(() => {
    client.prefix = prefix;
    client.aliases = new Collection();
    client.categories = fs.readdirSync("./commands/")
    client.commands = new Collection();
    client.limits = new Map();
    client.warns = new Collection();
    client.snipes = new Map();
    client.db = db;
    const commands = require("./structures/command");
    commands.run(client)

    const events = require("./structures/event");
    events.run(client)
    console.log("hello uwu this is a bot")
        /////////////////////////
        /// MongoDB System //////
        /////////////////////////

    let str = "mongodb://%username_password%" + Database.database.host + ":" + Database.database.port + "/" + Database.database.database;
    if (Database.database.auth.enabled) str = str.replace("%username_password%", Database.database.auth.username + ":" + Database.database.auth.password);
    else { str = str.replace("%username_password%", "") }

    mongoose.connect("mongodb://uao0jbjeyfesjpbcau1a:uao0jbjeyfesjpbcau1a@brrth799oqqdk5k-mongodb.services.clever-cloud.com:27017/brrth799oqqdk5k", { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Successfully Connect to MongoDB")
        ////////////////////////
        /// embed systems //////
        ////////////////////////

    client.error = (message, content) => {
        const embed = new Discord.MessageEmbed().setTitle(`${messages.Embeds.Error}`).setDescription(content).setThumbnail(message.guild.iconURL()).setColor(Colors.red)
        return message.channel.send({ embed: embed })
    }

    client.success = (message, content) => {
            const embed = new Discord.MessageEmbed().setTitle(`${messages.Embeds.Success}`).setDescription(content).setThumbnail(message.guild.iconURL()).setColor(Colors.green)
            return message.channel.send({ embed: embed })
        }
        
        // Gay Ass Filter
    client.on('message', async message => {
        if (message.channel.type === 'dm' || message.author.bot) return;

        const logchannel = client.channels.cache.find(channel => channel.id === `839327138691416126`)
        let words = ["Nigger", "Nigga", "Tranny", "Faggot", "Shemale", "Coon", "N igger"];

        let foundInText = false;
        for (var i in words) {
            if (message.content.toLocaleLowerCase().includes(words[i].toLowerCase())) foundInText = true
        }
        if (foundInText) {
            let logEmbed = new Discord.MessageEmbed()
                .setDescription(`<@${message.author.id}> Said a filter word`)
                .addField(`the message`, message.content)
                .addField(`Channel`, message.guild.channels.cache.get(message.channel.id).toString())
                .setColor(Colors.gold)
                .setTimestamp()
            logchannel.send(logEmbed)

            let embed = new Discord.MessageEmbed()
                .setDescription(`<@${message.author.id}> Said a filter word`)
                .setColor(Colors.gold)
                .setTimestamp()
            let msg = await message.channel.send(embed);
            message.delete()
            msg.delete({ Timeout: 35000 })

        }
    });

    client.on('guildMemberAdd', member => {
        console.log('User ' + member.user.username + ' has joined the server!')
        var role = member.guild.roles.cache.find(role => role.name === '✘ Member');
        member.addRole(role)
      });
      client.on('guildMemberAdd', member => {
        console.log('User ' + member.user.username + ' has joined the server!')
        var role = member.guild.roles.cache.find(role => role.name === 'Default');
        member.addRole(role)
      });
    //new code starts here
    //////////////////////
    /// logs system //////
    //////////////////////

    client.on("messageDelete", async msg => {
        const logs = await db2.fetch(`logs_${msg.guild.id}`)
        if (logs === null) return;
        if (msg.channel.type === "dm") return;
        if (msg.author.bot) return;
        client.channels.cache.get(logs).send(new Discord.MessageEmbed()
            .setColor(Colors.red)
            .setTitle("Message deleted")
            .setAuthor(msg.author.tag, msg.author.displayAvatarURL())
            .setDescription(msg.content)
            .setFooter("Message Deleted!", msg.author.displayAvatarURL())
            .setTimestamp()
        )
    });

    client.on("channelCreate", async ch => {
        const logs = await db2.fetch(`logs_${ch.guild.id}`)
        if (logs === null) return;
        client.channels.cache.get(logs).send(new Discord.MessageEmbed()
            .setColor(Colors.green)
            .setTitle("Channel created!")
            .setAuthor("Channel created!", ch.guild.iconURL())
            .addField("Name:", ch.name)
            .addField("Position:", ch.position)
            .setFooter("Channel created", ch.guild.iconURL())
            .setTimestamp()
        )
    });

    client.on("channelDelete", async ch => {
        const logs = await db2.fetch(`logs_${ch.guild.id}`)
        if (logs === null) return;

        client.channels.cache.get(logs).send(new Discord.MessageEmbed()
            .setColor(Colors.red)
            .setTitle("Deleted!")
            .setAuthor("Deleted!", ch.guild.iconURL())
            .addField("Name:", ch.name)
            .setFooter("Channel deleted", ch.guild.iconURL())
            .setTimestamp()
        )
    });
    client.on("roleCreate", async role => {
        const logs = await db2.fetch(`logs_${role.guild.id}`)
        if (logs === null) return;
        setTimeout(() => {
                client.channels.cache.get(logs).send(new Discord.MessageEmbed()
                    .setColor(Colors.green)
                    .setTitle("Role created")
                    .setAuthor("Role created", role.guild.iconURL())
                    .addField("Role name:", role.name)
                    .addField("Role id:", role.id)
                    .addField("Role:", `<@&${role.id}>`)
                    .setFooter("Role created", role.guild.iconURL())
                    .setTimestamp()
                )
            }, 1000 * 10) //time until the role gets created with name and stuff
    });
    client.on("roleDelete", async role => {
        const logs = await db2.fetch(`logs_${role.guild.id}`)
        if (logs === null) return;
        client.channels.cache.get(logs).send(new Discord.MessageEmbed()
            .setColor(Colors.red)
            .setTitle("Role deleted")
            .setAuthor("Role deleted", role.guild.iconURL())
            .addField("Role name:", role.name)
            .addField("Role id:", role.id)
            .setFooter("Role deleted", role.guild.iconURL())
            .setTimestamp()
        )
    });
    client.on("guildMemberAdd", async member => {

        const moment = require("moment")
        const logs = await db2.fetch(`logs_${member.guild.id}`)
        if (logs === null) return;
        client.channels.cache.get(logs).send(new Discord.MessageEmbed()
            .setColor(Colors.green)
            .setTitle("User joined!")
            .setAuthor("User joined", member.user.displayAvatarURL())
            .addField("User:", member.user.tag)
            .addField("Acoount creation", `\`${moment(member.user.createdTimestamp).fromNow()}\``)
            .setFooter("User joined", member.user.displayAvatarURL())
            .setTimestamp()
        )
    });
    client.on("guildMemberRemove", async member => {
        const moment = require("moment");
        const logs = await db2.fetch(`logs_${member.guild.id}`)
        if (logs === null) return;
        client.channels.cache.get(logs).send(new Discord.MessageEmbed()
            .setColor(Colors.red)
            .setTitle("User left!")
            .setAuthor("User left", member.user.displayAvatarURL())
            .addField("User:", member.user.tag)
            .addField("Acoount creation", `\`${moment(member.user.createdTimestamp).fromNow()}\``)
            .setFooter("User left", member.user.displayAvatarURL())
            .setTimestamp()
        )
    });
    client.on("messageUpdate", async(oldmessage, newmessage) => {
        const logs = await db2.fetch(`logs_${oldmessage.guild.id}`)
        if (logs === null) return;
        if (newmessage.author.bot || oldmessage.author.bot) return;
        let embed = new Discord.MessageEmbed()
            .setColor(Colors.red)
            .setAuthor("Message edited!", oldmessage.author.displayAvatarURL())
            .setDescription(`Old Message: \`${oldmessage}\` \n\n New Message: \`${newmessage}\``)
            .addField("Author:", oldmessage.author)
            .setFooter("Message edited", newmessage.author.displayAvatarURL())
            .setTimestamp()
        client.channels.cache.get(logs).send(embed)
    });

    client.on("emojiUpdate", async(oldname, newname) => {
        const embed = new Discord.MessageEmbed()
            .setColor(Colors.red)
            .setTitle("Emoji edited!")
            .setAuthor("Emoji edited!", oldname.guild.iconURL())
            .setDescription(`\`${oldname} => ${newname}\``)
            .setFooter("Emoji edited!", oldname.guild.iconURL())
            .setTimestamp()
        const logs = await db2.fetch(`logs_${oldmessage.guild.id}`)
        if (logs === null) return;
        client.channels.cache.get(logs).send(embed)
    });

    //thingy
    let generateEmbed = (color, title, message) => {
        let e = new Discord.MessageEmbed()
            .setColor(color)
            .setTitle(title);
        if (message) e.setDescription(message);
        return e;
    }

    let awaitMessage = async(channel, filter) => {
        let m;

        try {
            m = await channel.awaitMessages(filter, { max: 1, time: 60000, errors: ['time'] });
        } catch (e) {
            let embed = new Discord.MessageEmbed()
                .setColor(giveaway.fail.color)
                .setTitle(giveaway.fail.title)
                .setDescription(giveaway.fail.noTime)
                .setTimestamp();

            return channel.send(embed);
        }

        m.first().delete();

        return m.first().content;

    };

    client.on("messageReactionAdd", async(reaction, user) => {
        let data = db.get(reaction.message.guild.id);
        if (!data || reaction.message.id !== data.messageId) return;
        if (reaction.message.partial) await reaction.message.fetch();

        let msg = reaction.message;
        let emoji = reaction.emoji.id || reaction.emoji.name;
        let member = await msg.guild.members.fetch(user.id);

        let roles = reactionRoles.roles;
        let select = roles.filter(r => r.emoji == emoji);
        if (select) select = select[0];

        if (select) {
            member.roles.add(select.role);
        }

    });

    client.on("messageReactionRemove", async(reaction, user) => {
        let data = db.get(reaction.message.guild.id);
        if (!data || reaction.message.id !== data.messageId) return;
        if (reaction.message.partial) await reaction.message.fetch();

        let msg = reaction.message;
        let emoji = reaction.emoji.id || reaction.emoji.name;
        let member = await msg.guild.members.fetch(user.id);

        let roles = reactionRoles.roles;
        let select = roles.filter(r => r.emoji == emoji);
        if (select) select = select[0];

        if (select) {
            member.roles.remove(select.role);
        }
    });
    //
    client.on("message", async() => {

        setInterval(() => {
            const results = db2.fetchAll().filter(({ ID }) => {
                return ID.startsWith('MUTE_')
            });


            results.forEach(async obj => {
                const { ID } = obj;
                const data = JSON.parse(obj.data);
                const time = data.time - (Date.now() - data.date);

                if (time < 0) {
                    const guild = client.guilds.cache.get(data.guild);

                    const member = guild ? guild.members.cache.get(data.id) || await guild.members.fetch(data.id).catch(() => {}) : null;

                    if (!guild || !member) {
                        db2.delete(ID);
                        return;
                    }

                    const mute = guild.roles.cache.find(role => role.name.toLowerCase() === 'muted');

                    if (mute) {
                        member.roles.remove(mute).catch(() => {

                        })
                    }
                    db2.delete(ID);

                }
            })
        }, 60000)


    });





    import ('discord.js').TextChannel

    async function clear(channel, num, total = 0) {
        if (num <= 0) return total;
        const messages = await channel.messages.fetch({
            limit: num > 100 ? 100 : num
        });

        if (!messages.size) return total;

        await channel.bulkDelete(messages, true);

        total += messages.size;

        num -= messages.size;

        return clear(channel, num, total);
    }
    //
    const Discord = require('discord.js')
    module.exports.run = async(client, message) => {
        const channel = client.channels.cache.get('839327138691416126');
        client.on("guildBanAdd", function(guild, user) {
            const log = new Discord.MessageEmbed()
                .setTitle("ACTION TRIGGERED | MEMBER BANNED")
                .setColor("YELLOW")
                .setDescription(`*User has been banned in \`${guild.name}\`* \n\n` +
                    `• User Kicked : <@${user}> \n`)
                .setTimestamp()
                .setFooter("MineRIP Logs / This was recorded by the audit-log checker.")
            channel.send(log);
        });
    }
    client.login(token)
})