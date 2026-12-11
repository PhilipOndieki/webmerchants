// data/learn/project-js/week-1/day-2.ts
// Project JS, Week 1, Day 2: Conditions, Loops and Syntax

import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week1Day2: LessonDay = {
  course: 'project-js',
  week: 1,
  day: 2,
  lessonNumber: 2,
  title: 'Conditions, Loops and Syntax',
  seoTitle: 'JavaScript if, else, for and while Loops Explained | Project JS Week 1 Day 2',
  description:
    'Learn how JavaScript makes decisions with if, else if and else, how loops repeat work with for and while, and what every bracket and symbol means. Free lesson with two real practice problems.',
  estimatedMinutes: 165,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Day 2 of Project JavaScript.',
    },
    {
      type: 'paragraph',
      text: 'On Day 1 you learned to store and compare data. Today your programs learn to make decisions and to repeat work. These two skills sit inside almost every application you will ever build.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter. This is how you learn to solve problems without AI help.',
    },
  ],

  objectives: [
    'Write programs that make decisions with `if`, `else if` and `else`.',
    'Combine conditions with `&&`, `||` and `!`.',
    'Place one decision inside another with nested conditions.',
    'Repeat work with `for` and `while` loops.',
    'Control a loop with `break` and `continue`.',
    'Read and explain the symbols `()`, `{}`, `[]` and `;` in JavaScript code.',
    'Solve two real practice problems on your own.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'conditions',
      part: 'Part 1',
      title: 'Conditional statements',
      minutes: 30,
      blocks: [
        { type: 'heading', text: '1. What are conditional statements?' },
        { type: 'paragraph', text: 'A conditional statement lets a program make a decision.' },
        {
          type: 'paragraph',
          text: 'Imagine you build a banking application. The application must decide if a customer has enough money to withdraw. The rule is:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'If the balance is enough, approve the withdrawal.',
            'Otherwise, reject the withdrawal.',
          ],
        },
        {
          type: 'paragraph',
          text: 'JavaScript uses conditional statements to build decisions like this.',
        },

        { type: 'heading', text: '2. The if statement' },
        {
          type: 'paragraph',
          text: 'The `if` statement runs a block of code only when a condition is `true`.',
        },
        { type: 'paragraph', text: 'Syntax:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('if (condition) {', '    // Code runs if the condition is true', '}'),
        },
        { type: 'paragraph', text: 'Example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const accountBalance = 10000;',
            'const withdrawalAmount = 5000;',
            '',
            'if (accountBalance >= withdrawalAmount) {',
            '    console.log("Withdrawal approved");',
            '}'
          ),
          output: 'Withdrawal approved',
        },
        { type: 'paragraph', text: 'Break it into parts:' },
        {
          type: 'table',
          headers: ['Component', 'Purpose'],
          rows: [
            ['`if`', 'Starts the conditional statement.'],
            ['`()`', 'Holds the condition.'],
            ['`>=`', 'Checks if one value is greater than or equal to another.'],
            ['`{}`', 'Holds the code to run.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The condition is `true`, so JavaScript runs the code inside the curly braces.',
        },

        { type: 'heading', text: '3. The if...else statement' },
        { type: 'paragraph', text: 'What happens if the condition is false?' },
        {
          type: 'paragraph',
          text: 'Use `else` to say what must happen when the `if` condition is not true.',
        },
        { type: 'paragraph', text: 'Syntax:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'if (condition) {',
            '    // Runs when true',
            '} else {',
            '    // Runs when false',
            '}'
          ),
        },
        { type: 'paragraph', text: 'Example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const accountBalance = 3000;',
            'const withdrawalAmount = 5000;',
            '',
            'if (accountBalance >= withdrawalAmount) {',
            '    console.log("Withdrawal approved");',
            '} else {',
            '    console.log("Insufficient funds");',
            '}'
          ),
          output: 'Insufficient funds',
        },
        {
          type: 'paragraph',
          text: 'The account has only 3,000. The condition is `false`, so the `else` block runs.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Important',
          text: 'The `else` block has no condition of its own. It handles the other case, when the `if` condition is false.',
        },

        { type: 'heading', text: '4. The else if statement' },
        {
          type: 'paragraph',
          text: 'Sometimes a program must check several possible conditions. Imagine a grading system:',
        },
        {
          type: 'table',
          headers: ['Marks', 'Grade'],
          rows: [
            ['80 to 100', 'A'],
            ['70 to 79', 'B'],
            ['60 to 69', 'C'],
            ['50 to 59', 'D'],
            ['Below 50', 'F'],
          ],
        },
        { type: 'paragraph', text: 'Build this with `else if`:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const marks = 75;',
            '',
            'if (marks >= 80) {',
            '    console.log("Grade A");',
            '} else if (marks >= 70) {',
            '    console.log("Grade B");',
            '} else if (marks >= 60) {',
            '    console.log("Grade C");',
            '} else if (marks >= 50) {',
            '    console.log("Grade D");',
            '} else {',
            '    console.log("Grade F");',
            '}'
          ),
          output: 'Grade B',
        },
        {
          type: 'paragraph',
          text: 'JavaScript checks the conditions from top to bottom. When it finds a true condition, it runs that block and skips all the others.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Order matters',
          text: 'Put your conditions in the correct order, especially when they overlap. Imagine you put `marks >= 50` first. A student with 90 marks matches that condition first and gets Grade D. That is wrong.',
        },

        { type: 'heading', text: '5. Combining conditions with logical operators' },
        {
          type: 'paragraph',
          text: 'You learned `&&`, `||` and `!` on Day 1. Now use them inside conditional statements.',
        },
        { type: 'heading', text: 'A. AND (&&)' },
        { type: 'paragraph', text: 'Both conditions must be true.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const age = 25;',
            'const hasID = true;',
            '',
            'if (age >= 18 && hasID) {',
            '    console.log("Access granted");',
            '} else {',
            '    console.log("Access denied");',
            '}'
          ),
          output: 'Access granted',
        },
        { type: 'heading', text: 'B. OR (||)' },
        { type: 'paragraph', text: 'At least one condition must be true.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const isPremiumMember = false;',
            'const hasSpecialInvitation = true;',
            '',
            'if (isPremiumMember || hasSpecialInvitation) {',
            '    console.log("Eligible for special access");',
            '}'
          ),
          output: 'Eligible for special access',
        },
        { type: 'heading', text: 'C. NOT (!)' },
        { type: 'paragraph', text: 'It reverses a Boolean value.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const isAccountBlocked = false;',
            '',
            'if (!isAccountBlocked) {',
            '    console.log("Account is active");',
            '}'
          ),
          output: 'Account is active',
        },
        {
          type: 'paragraph',
          text: '`isAccountBlocked` is `false`. The `!` reverses it, so `!isAccountBlocked` is `true`.',
        },

        { type: 'heading', text: '6. Nested conditional statements' },
        {
          type: 'paragraph',
          text: 'A nested condition is an `if` statement inside another `if` statement.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const username = "Philip";',
            'const passwordCorrect = true;',
            'const accountActive = true;',
            '',
            'if (passwordCorrect) {',
            '    if (accountActive) {',
            '        console.log("Welcome, Philip");',
            '    } else {',
            '        console.log("Your account is inactive");',
            '    }',
            '} else {',
            '    console.log("Incorrect password");',
            '}'
          ),
          output: 'Welcome, Philip',
        },
        {
          type: 'paragraph',
          text: 'Think of it as a decision inside another decision. The program first checks the password. If the password is correct, it then checks if the account is active.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Where you use this',
          text: 'Nested conditions are common in login systems, payment processing and permission systems.',
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'loops',
      part: 'Part 2',
      title: 'Loops',
      minutes: 35,
      blocks: [
        {
          type: 'paragraph',
          text: 'Loops use the arithmetic and comparison operators from Day 1 to count and to decide when to stop. You also meet two new operators today: `++` and `--`.',
        },

        { type: 'heading', text: '7. What is a loop?' },
        { type: 'paragraph', text: 'A loop lets JavaScript run a block of code again and again.' },
        {
          type: 'paragraph',
          text: 'Imagine you must show the numbers 1 to 100. Without a loop, you write 100 separate `console.log()` lines. A loop solves this problem.',
        },
        {
          type: 'paragraph',
          text: 'JavaScript has several loop types. Today you learn `for` and `while`.',
        },

        { type: 'heading', text: '8. The for loop' },
        {
          type: 'paragraph',
          text: 'Use a `for` loop when you know how many times to repeat the work.',
        },
        { type: 'paragraph', text: 'Syntax:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'for (initialization; condition; update) {',
            '    // Code to repeat',
            '}'
          ),
        },
        { type: 'paragraph', text: 'Example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('for (let i = 1; i <= 5; i++) {', '    console.log(i);', '}'),
          output: '1\n2\n3\n4\n5',
        },
        { type: 'paragraph', text: 'Understand each part:' },
        {
          type: 'table',
          headers: ['Component', 'Meaning'],
          rows: [
            ['`let i = 1`', 'Sets the starting value of the counter.'],
            ['`i <= 5`', 'Decides if the loop must continue.'],
            ['`i++`', 'Adds one to the counter after each round.'],
            ['`{}`', 'Holds the code to repeat.'],
          ],
        },
        { type: 'paragraph', text: 'Follow the loop step by step:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Initialization: `i` is set to 1.',
            'Condition check: is `1 <= 5`? Yes.',
            'Run the code: it shows 1.',
            'Update: `i++` makes `i` equal to 2.',
            'Repeat: JavaScript checks the condition again and continues.',
            'End: when `i` becomes 6, the condition `6 <= 5` is false. The loop stops.',
          ],
        },
        { type: 'heading', text: 'A. Understanding i++' },
        {
          type: 'paragraph',
          text: '`i++` is the increment operator. It adds one to `i`. These two lines have the same effect when you use them alone:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code('i++;', 'i = i + 1;'),
        },
        {
          type: 'paragraph',
          text: 'In the same way, `i--` subtracts one from `i`.',
        },

        { type: 'heading', text: '9. The while loop' },
        {
          type: 'paragraph',
          text: 'A `while` loop runs again and again as long as its condition stays `true`.',
        },
        { type: 'paragraph', text: 'Syntax:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('while (condition) {', '    // Code to repeat', '}'),
        },
        { type: 'paragraph', text: 'Example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'let count = 1;',
            '',
            'while (count <= 5) {',
            '    console.log(count);',
            '    count++;',
            '}'
          ),
          output: '1\n2\n3\n4\n5',
        },
        {
          type: 'paragraph',
          text: 'See the difference from a `for` loop. In a `while` loop, you set the starting value before the loop. You update it inside the loop.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Infinite loops',
          text: 'Make sure the condition can become false at some point. If it cannot, the loop never stops. This is an infinite loop.',
        },
        { type: 'paragraph', text: 'This loop never changes `count`, so its condition is always true:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'let count = 1;',
            '',
            'while (count <= 5) {',
            '    console.log(count);',
            '}'
          ),
          caption: 'Do not run this. It never stops. If you do run it, press Ctrl + C in the terminal to stop it.',
        },

        { type: 'heading', text: '10. break and continue' },
        {
          type: 'paragraph',
          text: 'These two statements change how a loop runs.',
        },
        { type: 'heading', text: 'A. break' },
        { type: 'paragraph', text: '`break` stops the loop at once.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'for (let i = 1; i <= 10; i++) {',
            '    if (i === 5) {',
            '        break;',
            '    }',
            '',
            '    console.log(i);',
            '}'
          ),
          output: '1\n2\n3\n4',
        },
        {
          type: 'paragraph',
          text: 'When `i` becomes 5, `break` stops the loop. The number 5 is never shown.',
        },
        { type: 'heading', text: 'B. continue' },
        {
          type: 'paragraph',
          text: '`continue` skips the current round and goes to the next one.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'for (let i = 1; i <= 5; i++) {',
            '    if (i === 3) {',
            '        continue;',
            '    }',
            '',
            '    console.log(i);',
            '}'
          ),
          output: '1\n2\n4\n5',
        },
        {
          type: 'paragraph',
          text: 'The loop skips the number 3 but it keeps going.',
        },
        { type: 'paragraph', text: 'The difference between the two:' },
        {
          type: 'table',
          headers: ['Statement', 'Behaviour'],
          rows: [
            ['`break`', 'Stops the whole loop.'],
            ['`continue`', 'Skips only the current round.'],
          ],
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'syntax-symbols',
      part: 'Part 3',
      title: 'Understanding JavaScript syntax symbols',
      minutes: 20,
      blocks: [
        {
          type: 'paragraph',
          text: 'Many learners ask about the different sets of brackets and braces. Look at them one by one.',
        },

        { type: 'heading', text: '11. Parentheses ()' },
        { type: 'paragraph', text: 'Parentheses have several uses.' },
        { type: 'heading', text: 'A. Conditions' },
        {
          type: 'code',
          language: 'javascript',
          code: code('if (age >= 18) {', '    console.log("Adult");', '}'),
        },
        { type: 'heading', text: 'B. Loop conditions' },
        {
          type: 'code',
          language: 'javascript',
          code: code('while (count <= 5) {', '    count++;', '}'),
        },
        { type: 'heading', text: 'C. Grouping a calculation' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const result = (10 + 5) * 2;',
        },
        { type: 'heading', text: 'D. Function calls' },
        {
          type: 'code',
          language: 'javascript',
          code: 'console.log("Hello");',
        },
        {
          type: 'paragraph',
          text: 'The meaning depends on where the parentheses appear.',
        },

        { type: 'heading', text: '12. Curly braces {}' },
        { type: 'paragraph', text: 'Curly braces mostly mark a block of code.' },
        {
          type: 'code',
          language: 'javascript',
          code: code('if (age >= 18) {', '    console.log("Adult");', '}'),
        },
        {
          type: 'paragraph',
          text: 'The braces group the instructions that belong to the `if` statement. You also use braces for objects. You study objects on Day 4.',
        },

        { type: 'heading', text: '13. Square brackets []' },
        {
          type: 'paragraph',
          text: 'Square brackets create arrays and read items from them.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const fruits = ["Apple", "Mango", "Orange"];',
            '',
            'console.log(fruits[0]);'
          ),
          output: 'Apple',
        },
        { type: 'paragraph', text: 'JavaScript arrays start counting at zero:' },
        {
          type: 'table',
          headers: ['Index', 'Value'],
          rows: [
            ['0', 'Apple'],
            ['1', 'Mango'],
            ['2', 'Orange'],
          ],
        },
        { type: 'paragraph', text: 'You study arrays in full on Day 4.' },

        { type: 'heading', text: '14. Semicolons ;' },
        { type: 'paragraph', text: 'A semicolon marks the end of a statement.' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const age = 25;', 'const name = "Philip";', 'console.log(age);'),
        },
        {
          type: 'paragraph',
          text: 'JavaScript can add missing semicolons by itself. This is called automatic semicolon insertion. So semicolons are not required in every case. But it is good practice to use them every time.',
        },

        { type: 'heading', text: '15. Assignment versus comparison' },
        { type: 'paragraph', text: 'These symbols look alike but do different jobs:' },
        {
          type: 'table',
          headers: ['Symbol', 'Meaning', 'Example'],
          rows: [
            ['`=`', 'Assignment', '`age = 25`'],
            ['`==`', 'Loose equality', '`10 == "10"`'],
            ['`===`', 'Strict equality', '`10 === 10`'],
            ['`!=`', 'Loose inequality', '`10 != "10"`'],
            ['`!==`', 'Strict inequality', '`10 !== "10"`'],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Our rule',
          text: 'In modern JavaScript, use `===` and `!==`. Use the loose versions only when you have a specific reason.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'applications',
      part: 'Part 4',
      title: 'Practical applications',
      minutes: 15,
      blocks: [
        { type: 'paragraph', text: 'Now put all the ideas together.' },
        {
          type: 'callout',
          variant: 'definition',
          title: 'New idea: template literals',
          text: 'The examples below use template literals. A template literal uses backticks instead of quotes. Inside it, write `${...}` to insert a value or the result of a calculation into the text.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code('const name = "Philip";', 'console.log(`Hello, ${name}`);'),
          output: 'Hello, Philip',
        },

        { type: 'heading', text: 'Example 1: ATM withdrawal system' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const accountBalance = 15000;',
            'const withdrawalAmount = 5000;',
            'const accountActive = true;',
            '',
            'if (accountActive && withdrawalAmount > 0) {',
            '    if (accountBalance >= withdrawalAmount) {',
            '        console.log("Withdrawal successful");',
            '        console.log(`Remaining balance: ${accountBalance - withdrawalAmount}`);',
            '    } else {',
            '        console.log("Insufficient funds");',
            '    }',
            '} else {',
            '    console.log("Invalid transaction");',
            '}'
          ),
          output: 'Withdrawal successful\nRemaining balance: 10000',
        },
        { type: 'paragraph', text: 'Ideas used in this program:' },
        {
          type: 'list',
          ordered: false,
          items: [
            'Variables and constants.',
            'Comparison operators.',
            'Logical AND.',
            'Nested conditions.',
            'Arithmetic.',
            'Template literals.',
          ],
        },

        { type: 'heading', text: 'Example 2: Student grading system' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const studentName = "Philip";',
            'const marks = 85;',
            '',
            'if (marks >= 80) {',
            '    console.log(`${studentName} received Grade A`);',
            '} else if (marks >= 70) {',
            '    console.log(`${studentName} received Grade B`);',
            '} else if (marks >= 60) {',
            '    console.log(`${studentName} received Grade C`);',
            '} else if (marks >= 50) {',
            '    console.log(`${studentName} received Grade D`);',
            '} else {',
            '    console.log(`${studentName} received Grade F`);',
            '}'
          ),
          output: 'Philip received Grade A',
        },

        { type: 'heading', text: 'Example 3: Show student records with a loop' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'for (let studentNumber = 1; studentNumber <= 5; studentNumber++) {',
            '    console.log(`Processing student ${studentNumber}`);',
            '}'
          ),
          output:
            'Processing student 1\nProcessing student 2\nProcessing student 3\nProcessing student 4\nProcessing student 5',
        },
        {
          type: 'paragraph',
          text: 'This could be one part of a system that processes many student records.',
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'common-mistakes',
      part: 'Part 5',
      title: 'Common mistakes to avoid',
      minutes: 5,
      blocks: [
        {
          type: 'table',
          headers: ['Mistake', 'Why it is a problem'],
          rows: [
            ['Using `=` instead of `===` in a comparison', 'Assignment and comparison do different jobs.'],
            ['Forgetting `{}`', 'Code can run in a block you did not plan.'],
            ['Forgetting to update the counter of a `while` loop', 'It can create an infinite loop.'],
            ['Wrong order of `else if` conditions', 'The wrong condition can run first.'],
            ['Forgetting `break` when you need it', 'The loop can continue when you wanted it to stop.'],
            ['Using `i <= 5` when you meant `i < 5`', 'It changes how many times the loop runs.'],
          ],
        },
      ],
    },
  ],

  practice: {
    part: 'Part 6',
    title: 'Your practical assessment',
    minutes: 60,
    intro: [
      {
        type: 'paragraph',
        text: 'Today you solve two real problems. They are the assessment for Day 2. You do them yourself.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Do not use AI for this assessment',
        text: 'Write every line of code yourself. Do not ask an AI tool to write, fix or complete your answer. Do not paste the question into an AI tool. You may ask an AI tool to explain a concept or to show a different example of it. For example, "show me an example of a for loop". You must never use it to produce the answer to the question. This is how Project JS works. You learn when you struggle and then solve the problem on your own.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'The method',
        text: 'Read the problem twice. Plan on paper. Write the code. Run it. Compare your output with the checks. Open a hint only after you try. Open the solution last.',
      },
    ],
    exercises: [
      {
        id: 'w1d2-e1',
        number: 1,
        title: 'Practical scenario: matatu fare calculator',
        type: 'write-code',
        prompt: [
          { type: 'paragraph', text: 'A matatu charges fares by the hour of the day.' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Peak hours are 6 to 9 and 17 to 20, inclusive. The fare is 100 KES.',
              'Night hours are 22 to 23 and 0 to 4. The fare is 80 KES.',
              'All other hours cost 50 KES.',
            ],
          },
          { type: 'paragraph', text: 'Write a program that:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Uses a `for` loop to go through every hour from 0 to 23.',
              'Uses `if`, `else if` and `else` with `&&` and `||` to choose the fare.',
              'Prints a line for each hour, for example `Hour 7: 100 KES`.',
              'Counts the peak hours and prints the total at the end.',
            ],
          },
        ],
        hints: [
          'Each range needs two checks joined with `&&`. For example, hour 6 to 9 is `hour >= 6 && hour <= 9`.',
          'Peak hours have two ranges. Join the two ranges with `||`. Put each range in its own parentheses.',
          'Declare the peak counter before the loop. If you declare it inside the loop, it resets every hour.',
          'Hour 0 is a night hour. Test that your program prints 80 KES for it.',
        ],
        solution: [
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'let peakHours = 0;',
              '',
              'for (let hour = 0; hour <= 23; hour++) {',
              '    let fare;',
              '',
              '    if ((hour >= 6 && hour <= 9) || (hour >= 17 && hour <= 20)) {',
              '        fare = 100;',
              '        peakHours++;',
              '    } else if ((hour >= 22 && hour <= 23) || (hour >= 0 && hour <= 4)) {',
              '        fare = 80;',
              '    } else {',
              '        fare = 50;',
              '    }',
              '',
              '    console.log(`Hour ${hour}: ${fare} KES`);',
              '}',
              '',
              'console.log(`Peak hours: ${peakHours}`);'
            ),
            output:
              'Hour 0: 80 KES\nHour 1: 80 KES\n...\nHour 6: 100 KES\nHour 7: 100 KES\n...\nHour 23: 80 KES\nPeak hours: 8',
          },
          {
            type: 'paragraph',
            text: 'There are 8 peak hours: 6, 7, 8, 9, 17, 18, 19 and 20. Your program must print 24 hour lines and one total line.',
          },
        ],
      },
      {
        id: 'w1d2-e2',
        number: 2,
        title: 'Practical scenario: tenant rent arrears tracker',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'You manage a rental unit. Rent is 20,000 KES per month. The tenant has a 12-month lease. You must track the tenant\'s balance each month.',
          },
          { type: 'paragraph', text: 'This is the payment history of the tenant:' },
          {
            type: 'table',
            headers: ['Months', 'Payment (KES)'],
            rows: [
              ['1 to 4', '20000'],
              ['5 to 7', '12000'],
              ['8', '0'],
              ['9 to 12', '25000'],
            ],
          },
          { type: 'paragraph', text: 'Do these four steps each month. Do them in this order:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'If the balance is above 0, add a late fee. The fee is 5% of the balance carried from last month.',
              'Add the rent of the month to the balance.',
              'Work out the payment of the month from the history above.',
              'Subtract the payment from the balance.',
            ],
          },
          { type: 'paragraph', text: 'Then check the balance after the payment and choose a notice:' },
          {
            type: 'table',
            headers: ['Balance after payment', 'Print'],
            rows: [
              ['0 or less', 'Account clear'],
              ['Up to 20,000', 'Reminder'],
              ['Up to 40,000', 'Final notice'],
              ['Above 40,000', 'Legal action warning'],
            ],
          },
          { type: 'paragraph', text: 'Your program must:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Use a `for` loop for months 1 to 12.',
              'Use an `if`, `else if` and `else` chain for the payment history.',
              'Use a second `if`, `else if` and `else` chain for the notice.',
              'Print one line per month in the format shown below.',
              'After months 6 and 12, print a line like `Half-year statement: total paid 104000`. Use the `%` operator. The number is the total paid so far.',
              'Track the highest balance and the month when it happened. Print both at the end.',
              'Count the months with `Account clear`. Print the count at the end.',
            ],
          },
          { type: 'paragraph', text: 'Format of one line:' },
          {
            type: 'code',
            language: 'text',
            code: 'Month 6 | Fee: 400.00 | Paid: 12000 | Balance: 16400.00 | Reminder',
          },
          { type: 'paragraph', text: 'Rules:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Use no functions and no arrays.',
              'Use `const` for values that never change. Use named constants for the rent, the late fee rate and the notice limits.',
              'Use `===`, not `==`.',
              'Use `toFixed(2)` for the fee and the balance. Money values with decimals need it.',
              'Match the output format exactly.',
            ],
          },
          {
            type: 'callout',
            variant: 'note',
            title: 'Before you code',
            text: 'Predict the balance after month 5. Then predict month 6. Write the order of the four monthly steps on paper. If you swap steps 1 and 2, the late fee changes.',
          },
          { type: 'paragraph', text: 'Use these checkpoints to test your code:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'The balance of month 7 is 25220.00.',
              'The balance of month 8 is 46481.00. This is the highest balance.',
              'The final balance is 34947.32.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Self-check: the total rent charged is 240,000. The total paid is 216,000. The total of the late fees is the value your program prints. Your formula must hold: charged + fees - paid = final balance. Add the total late fees to your output and test it.',
          },
        ],
        hints: [
          'The payment chain needs range checks with `&&`. Review your matatu code.',
          'Month 8 has a payment of 0. Test that your balance still grows correctly.',
          'Declare your tracking variables before the loop. Variables you declare inside the loop reset every month.',
          'The half-year line is for months 6 and 12 only. A month is a multiple of 6 when `month % 6 === 0`.',
        ],
        solution: [
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const MONTHLY_RENT = 20000;',
              'const LATE_FEE_RATE = 0.05;',
              'const REMINDER_LIMIT = 20000;',
              'const FINAL_NOTICE_LIMIT = 40000;',
              '',
              'let balance = 0;',
              'let totalPaid = 0;',
              'let totalFees = 0;',
              'let highestBalance = 0;',
              'let highestMonth = 0;',
              'let clearMonths = 0;',
              '',
              'for (let month = 1; month <= 12; month++) {',
              '    let fee = 0;',
              '    if (balance > 0) {',
              '        fee = balance * LATE_FEE_RATE;',
              '    }',
              '',
              '    balance = balance + fee + MONTHLY_RENT;',
              '',
              '    let payment;',
              '    if (month <= 4) {',
              '        payment = 20000;',
              '    } else if (month <= 7) {',
              '        payment = 12000;',
              '    } else if (month === 8) {',
              '        payment = 0;',
              '    } else {',
              '        payment = 25000;',
              '    }',
              '',
              '    balance = balance - payment;',
              '    totalPaid = totalPaid + payment;',
              '    totalFees = totalFees + fee;',
              '',
              '    let notice;',
              '    if (balance <= 0) {',
              '        notice = "Account clear";',
              '        clearMonths++;',
              '    } else if (balance <= REMINDER_LIMIT) {',
              '        notice = "Reminder";',
              '    } else if (balance <= FINAL_NOTICE_LIMIT) {',
              '        notice = "Final notice";',
              '    } else {',
              '        notice = "Legal action warning";',
              '    }',
              '',
              '    if (balance > highestBalance) {',
              '        highestBalance = balance;',
              '        highestMonth = month;',
              '    }',
              '',
              '    console.log(`Month ${month} | Fee: ${fee.toFixed(2)} | Paid: ${payment} | Balance: ${balance.toFixed(2)} | ${notice}`);',
              '',
              '    if (month % 6 === 0) {',
              '        console.log(`Half-year statement: total paid ${totalPaid}`);',
              '    }',
              '}',
              '',
              'console.log(`Highest balance: ${highestBalance.toFixed(2)} in month ${highestMonth}`);',
              'console.log(`Months with Account clear: ${clearMonths}`);',
              'console.log(`Total late fees: ${totalFees.toFixed(2)}`);'
            ),
            output: [
              'Month 1 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 2 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 3 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 4 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 5 | Fee: 0.00 | Paid: 12000 | Balance: 8000.00 | Reminder',
              'Month 6 | Fee: 400.00 | Paid: 12000 | Balance: 16400.00 | Reminder',
              'Half-year statement: total paid 104000',
              'Month 7 | Fee: 820.00 | Paid: 12000 | Balance: 25220.00 | Final notice',
              'Month 8 | Fee: 1261.00 | Paid: 0 | Balance: 46481.00 | Legal action warning',
              'Month 9 | Fee: 2324.05 | Paid: 25000 | Balance: 43805.05 | Legal action warning',
              'Month 10 | Fee: 2190.25 | Paid: 25000 | Balance: 40995.30 | Legal action warning',
              'Month 11 | Fee: 2049.77 | Paid: 25000 | Balance: 38045.07 | Final notice',
              'Month 12 | Fee: 1902.25 | Paid: 25000 | Balance: 34947.32 | Final notice',
              'Half-year statement: total paid 216000',
              'Highest balance: 46481.00 in month 8',
              'Months with Account clear: 4',
              'Total late fees: 10947.32',
            ].join('\n'),
          },
          {
            type: 'callout',
            variant: 'note',
            title: 'Check the formula',
            text: 'Total charged 240000 + total fees 10947.32 - total paid 216000 = 34947.32. This equals the final balance, so the program is correct.',
          },
        ],
      },
    ],
  },

  keyTakeaways: [
    'A conditional statement lets a program make a decision. Use `if`, `else if` and `else`.',
    'JavaScript checks `else if` conditions from top to bottom. It runs the first true one. So the order matters.',
    'Combine conditions with `&&` (and), `||` (or) and `!` (not). Put one decision inside another with a nested condition.',
    'Use a `for` loop when you know how many times to repeat. Use a `while` loop when you repeat until a condition changes.',
    'A `while` loop must change something so its condition can become false. If not, it never stops.',
    '`break` stops the whole loop. `continue` skips only the current round.',
    '`()` hold conditions and function calls. `{}` hold blocks of code. `[]` create and read arrays. `;` ends a statement.',
    'Use `===` and `!==` for comparisons. `=` assigns a value.',
  ],

  toolsNote:
    'Use the same tools as Day 1. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node matatu.js`. Save each program in its own file.',

  resources: [
    {
      label: 'MDN: if...else',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else',
      description: 'The official reference for conditional statements.',
    },
    {
      label: 'MDN: for statement',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for',
      description: 'The official reference for the for loop.',
    },
    {
      label: 'MDN: while statement',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while',
      description: 'The official reference for the while loop.',
    },
  ],

  prev: { week: 1, day: 1 },
  next: { week: 1, day: 3 },
}