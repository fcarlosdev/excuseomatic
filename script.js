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
    "I am not feel like to do anything"
];

function getRandomExcuse() {
    return excuses[Math.floor(Math.random() * excuses.length)];
}

function generateExcuse() {
    const btn = document.getElementById('generate-btn');
    const display = document.getElementById('excuse-display');

    btn.disabled = true;
    btn.textContent = 'Generating...';

    setTimeout(() => {
        display.textContent = getRandomExcuse();
        btn.disabled = false;
        btn.textContent = 'Generate excuse';
    }, 400);
}

// Attach to window for browser usage (regular <script> tag)
if (typeof window !== 'undefined') {
    window.getRandomExcuse = getRandomExcuse;
    window.generateExcuse = generateExcuse;
}

// Export for node:test (CommonJS)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { excuses, getRandomExcuse, generateExcuse };
}
