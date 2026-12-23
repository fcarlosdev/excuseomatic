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

const portDisplay = document.getElementById('port-display');
const excuseDisplay = document.getElementById('excuse-display');
const generateBtn = document.getElementById('generate-btn');

// Show the port where the server is running
const port = window.location.port;
if (port) {
    portDisplay.textContent = ` (Port ${port})`;
} else {
    portDisplay.textContent = ' (running on file:// or default port)';
}

function generateExcuse() {
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * excuses.length);
        const randomExcuse = excuses[randomIndex];

        excuseDisplay.classList.remove('empty');
        excuseDisplay.textContent = randomExcuse;

        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate excuse';
    }, 400);
}