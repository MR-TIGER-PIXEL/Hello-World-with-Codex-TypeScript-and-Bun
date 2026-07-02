import { stdin as input, stdout as output } from "node:process";
import readline from "node:readline";

const colors = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
};

console.log(
  `${colors.bold}${colors.cyan}Welcome to the Bun TypeScript hello world program!${colors.reset}`,
);

const rl = readline.createInterface({ input, output });
const question = `${colors.yellow}What is your name? Type "quit" to exit.${colors.reset} `;

rl.setPrompt(question);
rl.prompt();

for await (const answer of rl) {
  const name = answer.trim();

  if (name.toLowerCase() === "quit") {
    console.log(`${colors.cyan}Goodbye! Thanks for stopping by.${colors.reset}`);
    break;
  }

  if (!name) {
    console.log(
      `${colors.yellow}Please type a name so I can greet you properly.${colors.reset}`,
    );
    rl.prompt();
    continue;
  }

  console.log(
    `${colors.green}Hello, ${colors.bold}${name}${colors.reset}${colors.green}! Nice to meet you.${colors.reset}`,
  );

  rl.prompt();
}

rl.close();
