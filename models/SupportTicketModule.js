const { MessageEmbed } = require("discord.js");
const { ask } = require("../utils/question");

exports.execute = async(channel, author, ticket, questions) => {
    let answers = [];
    let current = 0;

    for (let i = 0; i < questions.length; i++) {
        let val = await ask(channel, author, questions[current], current + 1, questions.length);
        answers.push({ question: questions[i], answer: val.response, current: val.current });
        current++;
    }

    let embed = new MessageEmbed().setColor("YELLOW");
    answers.forEach(answer => {
        embed.addField(answer.current + ". " + answer.question, answer.answer, true);
    });
    channel.send(embed.setDescription("Need to edit a response? Press 🗒️\nFinished? Press ✅")).then(async msg => {
        let reactions = ["✅", "🗒️"];
        reactions.forEach(async(r) => {
            await msg.react(r)
        });
        const filter = (reaction, ruser) => reactions.includes(reaction.emoji.name) && ruser.id === author.id;
        let collector = msg.createReactionCollector(filter);
        collector.on("collect", async r => {
            collector.stop();
            await channel.bulkDelete(100);
            if (r.emoji.name === "✅") {
                let newEnd = new MessageEmbed().setColor("YELLOW");
                answers.forEach(answer => {
                    newEnd.addField(answer.current + ". " + answer.question, answer.answer, true);
                });
                channel.send(newEnd);
            } else if (r.emoji.name === "🗒️") {
                answers = [];
                current = 0;
                await exports.execute(channel, author, ticket, questions);
            }
        });
    })
}