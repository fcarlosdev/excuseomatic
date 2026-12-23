const excuses = [
    "My dog ate my homework... and my laptop... and my calendar.",
    "I was stuck in a time loop and couldn't escape until now.",
    "The Wi-Fi signal was abducted by aliens.",
    "I accidentally joined a silent meditation retreat for three days.",
    "My calendar thought I was on vacation in the 18th century.",
    "A squirrel chewed through my power cable.",
    "I was busy negotiating peace between two rival pigeons.",
    "The coffee machine rebellion delayed me by several hours.",
    "My timezone is currently experiencing a leap year from 2024.",
    "I was trapped in an elevator with a very chatty mime.",
    "My computer decided to update itself during the meeting.",
    "I was helping a lost tourist find the nearest library.",
    "The power went out because of a very dramatic thunderstorm.",
    "I was stuck in a meeting about how to have fewer meetings.",
    "My alarm clock and I had a disagreement this morning."
];

function getRandomExcuse() {
    return excuses[Math.floor(Math.random() * excuses.length)];
}

export { excuses, getRandomExcuse };