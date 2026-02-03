const readline = require('readline');
const { askGroq } = require('./hc-ai');

function startCli() {
  console.log('Ad HC BOT (India Healthcare Assistant)');
  console.log('Ask about schemes, eligibility, discounts & policies in India.');
  console.log("Type 'exit' to quit.\n");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const ask = () => {
    rl.question('You: ', async (question) => {
      const trimmed = question.trim();
      if (!trimmed) {
        return ask();
      }
      if (trimmed.toLowerCase() === 'exit') {
        console.log('Ad HC BOT: Goodbye, stay healthy!');
        rl.close();
        return;
      }

      console.log('\nAd HC BOT: (thinking...)\n');
      const answer = await askGroq(trimmed);
      console.log(`Ad HC BOT: ${answer}\n`);
      ask();
    });
  };

  ask();
}

startCli();


