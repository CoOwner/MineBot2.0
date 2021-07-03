module.exports = (client) => {
  console.log(`This is: ${client.user.tag}`);
   let statuses = [
        "mine.rip",
        "hyzeria.net",
        "MineRIP Network",
        "Hyzeria Network",
        "Watching for tickets",
        ";help"
    ]

    setInterval(function() {
        let status = statuses[Math.floor(Math.random() * statuses.length)];
        client.user.setActivity(status, {type: "PLAYING"});

    }, 2000)

}