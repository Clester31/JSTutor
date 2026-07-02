import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.problem.create({
    data: {
      name: "Add Numbers in Range",
      description:
        "Use a for loop to calculate the sum of all numbers from a start value to an end value, inclusive.",
      summary:
        "In this problem, you will implement a function called `addRange(start, end)` that takes two integer parameters, `start` and `end`. The function should use a for loop to add every number from `start` to `end`, inclusive, and return the total sum. If `start` is greater than `end`, the function should return 0.\n\nThe standard implementation of a for loop in JavaScript is as follows:\n\n```javascript\nfor (let i = start; i <= end; i++) {\n  // code goes here\n}\n```\n\nReplace `start` and `end` with the actual function parameters. Return the sum of all numbers in the range.",
      exampleOutput: [
        "addRange(1, 5) -> 15",
        "addRange(10, 10) -> 10",
        "addRange(-3, 2) -> -3",
      ],
      difficulty: "BEGINNER",
      starterCode: `function addRange(start, end) {\n  // Write your for loop here\n\n}`,
      functionName: "addRange",
      testCases: {
        create: [
          {
            input: [1, 5],
            expected: 15,
            isHidden: false,
            order: 0,
          },
          { input: [10, 10], expected: 10, isHidden: false, order: 1 },
          {
            input: [-3, 2],
            expected: -3,
            isHidden: true,
            order: 2,
          },
        ],
      },
    },
  });

  await prisma.problem.create({
    data: {
      name: "Print First Word Only",
      description:
        "Write a function `printFirstWord(sentence)` that takes a string `sentence` and prints the first word of the sentence to the console.",
      summary:
        "In this problem, you will implement a function called `printFirstWord(sentence)` that takes a single string parameter, `sentence`. The function should split the sentence into individual words and print only the first word to the console.\n\nYou can split a string into an array of words using the `split` method, which divides a string into a list based on a separator:\n\n```javascript\nconst words = sentence.split(\" \");\n```\n\nOnce you have the array of words, print the first element to the console.",
      exampleOutput: [
        'printFirstWord("Hello World") -> Hello',
        'printFirstWord("JavaScript is fun") -> JavaScript',
        'printFirstWord("OpenAI creates AI") -> OpenAI',
      ],
      difficulty: "BEGINNER",
      starterCode: `function printFirstWord(sentence) {\n  // Write your code here\n\n}`,
      functionName: "printFirstWord",
      testCases: {
        create: [
          {
            input: ["Hello World"],
            expected: ["Hello"],
            isHidden: false,
            order: 0,
          },
          {
            input: ["JavaScript is fun"],
            expected: ["JavaScript"],
            isHidden: false,
            order: 1,
          },
          {
            input: ["OpenAI creates AI"],
            expected: ["OpenAI"],
            isHidden: true,
            order: 2,
          },
        ],
      },
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
