// Project JS, Week 1, Day 3: JavaScript Functions

import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week1Day3: LessonDay = {
  course: 'project-js',
  week: 1,
  day: 3,
  lessonNumber: 3,
  title: 'JavaScript Functions',
  seoTitle: 'JavaScript Functions Explained: Parameters, Return and Arrow Functions | Project JS Week 1 Day 3',
  description:
    'Learn how to write JavaScript functions: declarations, parameters, return values, scope, function expressions and arrow functions. Free lesson with a real payroll practice problem and code review.',
  estimatedMinutes: 165,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Day 3 of Project JavaScript.',
    },
    {
      type: 'paragraph',
      text: 'Today you learn functions. A function is code that you write once and use many times. Real applications are built from small functions that work together.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Today is about freedom',
      text: 'Something changes today. You stop only following examples. You start to write your own code from an empty file. Think about that freedom. You do not wait for someone to give you the answer. You build the answer yourself.',
    },
    {
      type: 'callout',
      variant: 'rule',
      title: 'AI is your buddy, not your boss',
      text: 'You do not have to put AI away. Use it like a friend who sits next to you. A friend can explain an idea, show you another example and help you read an error message. A friend does not do your work. You write the code. You make the decisions. This is how you become a developer who solves problems with AI or without it.',
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Get your code reviewed',
      text: 'You can now send your code to us for review. Send it as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. You get feedback on what to improve. The practical assessment at the end of this lesson explains how.',
    },
  ],

  objectives: [
    'Write and call a function.',
    'Create functions with one or more parameters and pass arguments to them.',
    'Return values from functions and reuse them in calculations.',
    'Explain the difference between `return` and `console.log()`.',
    'Identify local and global variables.',
    'Write function declarations, function expressions and arrow functions.',
    'Combine several functions to solve a programming problem.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'intro-functions',
      part: 'Part 1',
      title: 'Introduction to functions',
      minutes: 10,
      blocks: [
        { type: 'heading', text: 'What is a function?' },
        {
          type: 'paragraph',
          text: 'A function is a reusable block of code that does one task.',
        },
        {
          type: 'paragraph',
          text: 'Think about a calculator. When you want to add two numbers, you do not build a new calculator each time. You give it two numbers and it adds them. JavaScript functions work in the same way.',
        },
        { type: 'paragraph', text: 'Look at this code:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const firstNumber = 10;',
            'const secondNumber = 20;',
            '',
            'const total = firstNumber + secondNumber;',
            '',
            'console.log(total);'
          ),
          output: '30',
        },
        {
          type: 'paragraph',
          text: 'It works. But what if you must add another pair of numbers? You might write this:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const firstTotal = 10 + 20;',
            'const secondTotal = 30 + 40;',
            'const thirdTotal = 50 + 60;',
            '',
            'console.log(firstTotal);',
            'console.log(secondTotal);',
            'console.log(thirdTotal);'
          ),
          output: '30\n70\n110',
        },
        {
          type: 'paragraph',
          text: 'Imagine doing this hundreds of times. Functions solve this problem. You write the logic once and you reuse it.',
        },

        { type: 'heading', text: 'Our first function' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser() {',
            '    console.log("Welcome to JavaScript!");',
            '}',
            '',
            'greetUser();'
          ),
          output: 'Welcome to JavaScript!',
        },
        { type: 'paragraph', text: 'Break it into parts:' },
        {
          type: 'table',
          headers: ['Code', 'Meaning'],
          rows: [
            ['`function`', 'The keyword that declares a function.'],
            ['`greetUser`', 'The name of the function.'],
            ['`()`', 'Holds the parameters, if there are any.'],
            ['`{}`', 'Holds the instructions of the function.'],
            ['`greetUser()`', 'Calls the function. This runs it.'],
          ],
        },

        { type: 'heading', text: 'Declaring is not the same as calling' },
        {
          type: 'paragraph',
          text: 'Writing a function does not run it. This code declares the function. It shows nothing:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code('function greetUser() {', '    console.log("Welcome!");', '}'),
        },
        { type: 'paragraph', text: 'To run it, you must call it:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser() {',
            '    console.log("Welcome!");',
            '}',
            '',
            'greetUser();'
          ),
          output: 'Welcome!',
        },
        { type: 'paragraph', text: 'You can call the same function many times:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser() {',
            '    console.log("Welcome!");',
            '}',
            '',
            'greetUser();',
            'greetUser();',
            'greetUser();'
          ),
          output: 'Welcome!\nWelcome!\nWelcome!',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Remember',
          text: 'A function lets you write instructions once and run them whenever you need them.',
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'declaring-calling',
      part: 'Part 2',
      title: 'Declaring and calling functions',
      minutes: 15,
      blocks: [
        { type: 'paragraph', text: 'There are two important actions when you work with functions:' },
        {
          type: 'list',
          ordered: true,
          items: ['Function declaration.', 'Function invocation (calling).'],
        },

        { type: 'heading', text: 'A. Function declaration' },
        { type: 'paragraph', text: 'A function declaration defines the function.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateTotal() {',
            '    const price = 500;',
            '    const quantity = 3;',
            '',
            '    const total = price * quantity;',
            '',
            '    console.log(total);',
            '}'
          ),
        },
        {
          type: 'paragraph',
          text: 'Nothing shows yet because we did not call the function.',
        },

        { type: 'heading', text: 'B. Function invocation' },
        { type: 'paragraph', text: 'To run the function, call it:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateTotal() {',
            '    const price = 500;',
            '    const quantity = 3;',
            '',
            '    const total = price * quantity;',
            '',
            '    console.log(total);',
            '}',
            '',
            'calculateTotal();'
          ),
          output: '1500',
        },

        { type: 'heading', text: 'C. Functions can do different tasks' },
        {
          type: 'paragraph',
          text: 'A company can need different functions for different jobs. Each function has its own responsibility.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateSalary() {',
            '    console.log("Calculating employee salary...");',
            '}',
            '',
            'function sendEmail() {',
            '    console.log("Sending employee email...");',
            '}',
            '',
            'function generateReport() {',
            '    console.log("Generating monthly report...");',
            '}',
            '',
            'calculateSalary();',
            'generateReport();',
            'sendEmail();'
          ),
          output:
            'Calculating employee salary...\nGenerating monthly report...\nSending employee email...',
        },
        {
          type: 'paragraph',
          text: 'You call them one by one, in any order you choose.',
        },

        { type: 'heading', text: 'D. Declarations and the order of execution' },
        { type: 'paragraph', text: 'Look at this code:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'greet();',
            '',
            'function greet() {',
            '    console.log("Hello!");',
            '}'
          ),
          output: 'Hello!',
        },
        {
          type: 'paragraph',
          text: 'This works because JavaScript hoists function declarations.',
        },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Hoisting',
          text: 'Hoisting means JavaScript reads certain declarations before it runs the rest of the code.',
        },
        {
          type: 'paragraph',
          text: 'For now, remember this: you can usually call a function that you declared with the `function` keyword before the line where you wrote it. Later you see that function expressions behave in a different way.',
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'parameters-arguments',
      part: 'Part 3',
      title: 'Parameters and arguments',
      minutes: 15,
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'A key idea',
          text: 'This is one of the most important ideas in today\'s lesson.',
        },
        {
          type: 'paragraph',
          text: 'Until now, our functions did their work without any information from outside. But what if you want a function to greet different people? You do not want a separate function for every person. Parameters and arguments solve this.',
        },

        { type: 'heading', text: 'A. Understanding parameters' },
        {
          type: 'paragraph',
          text: 'A parameter is a variable in the parentheses of a function. It receives information when the function is called.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code('function greetUser(name) {', '    console.log(`Hello, ${name}`);', '}'),
        },
        {
          type: 'paragraph',
          text: 'Here `name` is a parameter. It is a placeholder for information that you supply later.',
        },

        { type: 'heading', text: 'B. Understanding arguments' },
        {
          type: 'paragraph',
          text: 'An argument is the real value that you pass into a function when you call it.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser(name) {',
            '    console.log(`Hello, ${name}`);',
            '}',
            '',
            'greetUser("Philip");'
          ),
          output: 'Hello, Philip',
        },
        {
          type: 'list',
          ordered: false,
          items: ['`name` is the parameter.', '`"Philip"` is the argument.'],
        },
        { type: 'paragraph', text: 'Call the same function with different arguments:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser(name) {',
            '    console.log(`Hello, ${name}`);',
            '}',
            '',
            'greetUser("Philip");',
            'greetUser("James");',
            'greetUser("Mary");'
          ),
          output: 'Hello, Philip\nHello, James\nHello, Mary',
        },
        { type: 'paragraph', text: 'One function, many uses.' },

        { type: 'heading', text: 'C. Multiple parameters' },
        { type: 'paragraph', text: 'A function can accept more than one parameter.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function addNumbers(firstNumber, secondNumber) {',
            '    const total = firstNumber + secondNumber;',
            '',
            '    console.log(total);',
            '}',
            '',
            'addNumbers(10, 20);'
          ),
          output: '30',
        },
        {
          type: 'list',
          ordered: false,
          items: ['`firstNumber` receives 10.', '`secondNumber` receives 20.'],
        },
        { type: 'paragraph', text: 'You can change the arguments:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function addNumbers(firstNumber, secondNumber) {',
            '    console.log(firstNumber + secondNumber);',
            '}',
            '',
            'addNumbers(50, 100);',
            'addNumbers(200, 300);'
          ),
          output: '150\n500',
        },

        { type: 'heading', text: 'D. Parameters match by position' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function introducePerson(name, age, country) {',
            '    console.log(`Name: ${name}`);',
            '    console.log(`Age: ${age}`);',
            '    console.log(`Country: ${country}`);',
            '}',
            '',
            'introducePerson("Philip", 25, "Kenya");'
          ),
          output: 'Name: Philip\nAge: 25\nCountry: Kenya',
        },
        { type: 'paragraph', text: 'JavaScript gives the arguments to the parameters in order:' },
        {
          type: 'table',
          headers: ['Parameter', 'Argument'],
          rows: [
            ['`name`', '`"Philip"`'],
            ['`age`', '`25`'],
            ['`country`', '`"Kenya"`'],
          ],
        },
        {
          type: 'paragraph',
          text: 'If you change the order of the arguments, you change which parameter gets which value.',
        },

        { type: 'heading', text: 'E. What if an argument is missing?' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser(name) {',
            '    console.log(`Hello, ${name}`);',
            '}',
            '',
            'greetUser();'
          ),
          output: 'Hello, undefined',
        },
        {
          type: 'paragraph',
          text: 'Why? JavaScript has no value to give to `name`, so its value is `undefined`. You can set a default parameter:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser(name = "Guest") {',
            '    console.log(`Hello, ${name}`);',
            '}',
            '',
            'greetUser();',
            'greetUser("Philip");'
          ),
          output: 'Hello, Guest\nHello, Philip',
        },
        {
          type: 'paragraph',
          text: 'A default parameter gives a fallback value when you leave out the argument, or when you pass `undefined` on purpose.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'return-statement',
      part: 'Part 4',
      title: 'The return statement',
      minutes: 20,
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'The key section',
          text: 'This is probably the most important section of today\'s lesson. You must understand the difference between `console.log()` and `return`.',
        },

        { type: 'heading', text: 'A. Understanding console.log()' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function addNumbers(a, b) {',
            '    console.log(a + b);',
            '}',
            '',
            'addNumbers(10, 20);'
          ),
          output: '30',
        },
        {
          type: 'paragraph',
          text: 'The function shows the result in the console. But what if another part of your program needs that result? Try this:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function addNumbers(a, b) {',
            '    console.log(a + b);',
            '}',
            '',
            'const result = addNumbers(10, 20);',
            '',
            'console.log(result);'
          ),
          output: '30\nundefined',
        },
        {
          type: 'paragraph',
          text: 'Why is the second line `undefined`? `console.log()` shows a value but it does not send the value out of the function. A JavaScript function returns `undefined` by default when you do not tell it what to return.',
        },

        { type: 'heading', text: 'B. Understanding return' },
        {
          type: 'paragraph',
          text: 'The `return` keyword sends a value back from a function to the place where you called the function.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function addNumbers(a, b) {',
            '    return a + b;',
            '}',
            '',
            'const result = addNumbers(10, 20);',
            '',
            'console.log(result);'
          ),
          output: '30',
        },
        { type: 'paragraph', text: 'Now you can store the result and use it again.' },

        { type: 'heading', text: 'C. Use returned values in calculations' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateTotal(price, quantity) {',
            '    return price * quantity;',
            '}',
            '',
            'const orderTotal = calculateTotal(500, 3);',
            '',
            'const finalAmount = orderTotal + 200;',
            '',
            'console.log(finalAmount);'
          ),
          output: '1700',
        },
        { type: 'paragraph', text: 'See what happened:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'The function received 500 and 3.',
            'It multiplied them.',
            'It returned 1500.',
            'We stored the returned value in `orderTotal`.',
            'We added 200 to that result.',
          ],
        },
        { type: 'paragraph', text: 'This is why returning values is so useful.' },

        { type: 'heading', text: 'D. Return ends a function at once' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function checkAge(age) {',
            '    if (age >= 18) {',
            '        return "Eligible";',
            '    }',
            '',
            '    return "Not eligible";',
            '}',
            '',
            'const result = checkAge(20);',
            '',
            'console.log(result);'
          ),
          output: 'Eligible',
        },
        {
          type: 'paragraph',
          text: 'When JavaScript runs `return`, the function stops. Code after `return` never runs:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function testFunction() {',
            '    return "Finished";',
            '',
            '    console.log("This will not execute");',
            '}',
            '',
            'testFunction();'
          ),
          caption: 'The console.log() line after return is unreachable. It never runs.',
        },

        { type: 'heading', text: 'E. return versus console.log()' },
        {
          type: 'table',
          headers: ['console.log()', 'return'],
          rows: [
            ['Shows information in the console.', 'Sends a value back from a function.'],
            ['Does not give a function result by itself.', 'Gives a value that you can store or reuse.'],
            ['Useful for debugging and for showing information.', 'Useful for calculations and program logic.'],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'A useful rule',
          text: 'Use `return` when another part of your program needs the result. Use `console.log()` when you want to show information.',
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'function-scope',
      part: 'Part 5',
      title: 'Function scope',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'Scope decides where in your program you can use a variable. Learn three ideas.',
        },

        { type: 'heading', text: 'A. Local variables' },
        {
          type: 'paragraph',
          text: 'A variable that you declare inside a function is local to that function.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateSalary() {',
            '    const salary = 50000;',
            '',
            '    console.log(salary);',
            '}',
            '',
            'calculateSalary();'
          ),
          output: '50000',
        },
        { type: 'paragraph', text: 'What happens if you try this?' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateSalary() {',
            '    const salary = 50000;',
            '}',
            '',
            'console.log(salary);'
          ),
          output: 'ReferenceError: salary is not defined',
        },
        {
          type: 'paragraph',
          text: 'You get a `ReferenceError`. The variable `salary` lives inside the function. You cannot use it outside the function.',
        },

        { type: 'heading', text: 'B. Global variables' },
        {
          type: 'paragraph',
          text: 'A variable that you declare outside a function can usually be used inside it.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const companyName = "ABC Technologies";',
            '',
            'function displayCompany() {',
            '    console.log(companyName);',
            '}',
            '',
            'displayCompany();'
          ),
          output: 'ABC Technologies',
        },
        {
          type: 'paragraph',
          text: 'The function can use `companyName` because the variable is in the outer scope.',
        },

        { type: 'heading', text: 'C. Local and global variables together' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const taxRate = 0.1;',
            '',
            'function calculateTax(salary) {',
            '    const tax = salary * taxRate;',
            '',
            '    return tax;',
            '}',
            '',
            'const employeeTax = calculateTax(50000);',
            '',
            'console.log(employeeTax);'
          ),
          output: '5000',
        },
        { type: 'paragraph', text: 'Find the scope of each variable:' },
        {
          type: 'table',
          headers: ['Variable', 'Scope'],
          rows: [
            ['`taxRate`', 'Global (outer scope)'],
            ['`salary`', 'Local to the function'],
            ['`tax`', 'Local to the function'],
            ['`employeeTax`', 'Global (outer scope)'],
          ],
        },

        { type: 'heading', text: 'D. Block scope reminder' },
        {
          type: 'paragraph',
          text: 'Remember from Day 1 that `let` and `const` are block-scoped.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'if (true) {',
            '    const message = "Hello";',
            '}',
            '',
            'console.log(message);'
          ),
          output: 'ReferenceError: message is not defined',
        },
        {
          type: 'paragraph',
          text: 'This gives a `ReferenceError` because `message` exists only inside the `if` block. A function also makes its own scope.',
        },
      ],
    },

    // ───────────────────────── PART 6 ─────────────────────────
    {
      id: 'function-expressions',
      part: 'Part 6',
      title: 'Function expressions',
      minutes: 15,
      blocks: [
        { type: 'paragraph', text: 'Until now we used function declarations:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('function greetUser() {', '    console.log("Hello!");', '}'),
        },
        {
          type: 'paragraph',
          text: 'JavaScript also lets you store a function in a variable. This is a function expression.',
        },

        { type: 'heading', text: 'A. Basic function expression' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const greetUser = function() {',
            '    console.log("Hello!");',
            '};',
            '',
            'greetUser();'
          ),
          output: 'Hello!',
        },
        { type: 'paragraph', text: 'See the difference. A function declaration:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('function greetUser() {', '    console.log("Hello!");', '}'),
        },
        { type: 'paragraph', text: 'A function expression:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const greetUser = function() {', '    console.log("Hello!");', '};'),
        },
        { type: 'paragraph', text: 'In the second example:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`const` declares a variable.',
            '`greetUser` is the name of the variable.',
            '`function()` creates the function.',
            'The function is assigned to the variable.',
          ],
        },

        { type: 'heading', text: 'B. Function expressions with parameters' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const calculateArea = function(length, width) {',
            '    return length * width;',
            '};',
            '',
            'const area = calculateArea(10, 5);',
            '',
            'console.log(area);'
          ),
          output: '50',
        },

        { type: 'heading', text: 'C. Important difference: hoisting' },
        {
          type: 'paragraph',
          text: 'You can usually call a function declaration before its definition:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'greetUser();',
            '',
            'function greetUser() {',
            '    console.log("Hello!");',
            '}'
          ),
          output: 'Hello!',
        },
        {
          type: 'paragraph',
          text: 'But you cannot call a function expression that you assigned to a `const` before the variable gets its value:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'greetUser();',
            '',
            'const greetUser = function() {',
            '    console.log("Hello!");',
            '};'
          ),
          output: "ReferenceError: Cannot access 'greetUser' before initialization",
        },
        {
          type: 'paragraph',
          text: 'For now, understand that these are two different ways to define a function. They start to work at different times.',
        },
      ],
    },

    // ───────────────────────── PART 7 ─────────────────────────
    {
      id: 'arrow-functions',
      part: 'Part 7',
      title: 'Arrow functions',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'Arrow functions are a shorter way to write function expressions. Developers use them a lot in modern JavaScript.',
        },

        { type: 'heading', text: 'A. Basic arrow function' },
        { type: 'paragraph', text: 'A traditional function expression:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const greetUser = function() {', '    console.log("Hello!");', '};'),
        },
        { type: 'paragraph', text: 'The same function as an arrow function:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const greetUser = () => {', '    console.log("Hello!");', '};'),
        },
        {
          type: 'paragraph',
          text: 'The arrow is `=>`. It separates the parameters of the function from its body.',
        },

        { type: 'heading', text: 'B. Arrow functions with parameters' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const addNumbers = (a, b) => {',
            '    return a + b;',
            '};',
            '',
            'console.log(addNumbers(10, 20));'
          ),
          output: '30',
        },

        { type: 'heading', text: 'C. Implicit return' },
        {
          type: 'paragraph',
          text: 'When an arrow function has only one expression, you can leave out the curly braces and the `return` keyword.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const addNumbers = (a, b) => a + b;',
            '',
            'console.log(addNumbers(10, 20));'
          ),
          output: '30',
        },
        { type: 'paragraph', text: 'This is an implicit return. Compare these two:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const multiply = (a, b) => {',
            '    return a * b;',
            '};'
          ),
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'const multiply = (a, b) => a * b;',
        },
        { type: 'paragraph', text: 'Both return the result of the multiplication.' },

        { type: 'heading', text: 'D. One parameter' },
        {
          type: 'paragraph',
          text: 'If an arrow function has exactly one parameter, you can leave out the parentheses.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const greetUser = name => {',
            '    return `Hello, ${name}`;',
            '};',
            '',
            'console.log(greetUser("Philip"));'
          ),
          output: 'Hello, Philip',
        },
        {
          type: 'paragraph',
          text: 'It is also correct to keep the parentheses:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const greetUser = (name) => {',
            '    return `Hello, ${name}`;',
            '};'
          ),
        },

        { type: 'heading', text: 'E. No parameters' },
        { type: 'paragraph', text: 'When there are no parameters, use empty parentheses:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const sayHello = () => {',
            '    console.log("Hello!");',
            '};',
            '',
            'sayHello();'
          ),
          output: 'Hello!',
        },

        { type: 'heading', text: 'F. An important difference' },
        {
          type: 'callout',
          variant: 'note',
          title: 'For later',
          text: 'Arrow functions are not the same as regular functions. For example, they do not have their own `this` value and you cannot use them as constructors with `new`. We study this later. For now, focus on how to declare functions, call them, pass arguments and return values.',
        },
      ],
    },

    // ───────────────────────── PART 8 ─────────────────────────
    {
      id: 'putting-together',
      part: 'Part 8',
      title: 'Putting everything together',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'Now combine the ideas in a small employee payroll program.',
        },
        { type: 'heading', text: 'Scenario' },
        { type: 'paragraph', text: 'A company needs to calculate the final salary of an employee. The employee receives:' },
        {
          type: 'list',
          ordered: false,
          items: [
            'Basic salary: KSh 50,000.',
            'Transport allowance: KSh 5,000.',
            'Tax rate: 10%.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The program must calculate the gross salary, the tax and the net salary.',
        },

        { type: 'heading', text: 'Complete example' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employeeName = "Philip";',
            'const basicSalary = 50000;',
            'const transportAllowance = 5000;',
            'const taxRate = 0.10;',
            '',
            '// Function declaration',
            'function calculateGrossSalary(salary, allowance) {',
            '    return salary + allowance;',
            '}',
            '',
            '// Function expression',
            'const calculateTax = function(grossSalary) {',
            '    return grossSalary * taxRate;',
            '};',
            '',
            '// Arrow function',
            'const calculateNetSalary = (grossSalary, tax) => {',
            '    return grossSalary - tax;',
            '};',
            '',
            '// Function calls',
            'const grossSalary = calculateGrossSalary(',
            '    basicSalary,',
            '    transportAllowance',
            ');',
            '',
            'const tax = calculateTax(grossSalary);',
            '',
            'const netSalary = calculateNetSalary(grossSalary, tax);',
            '',
            '// Display results',
            'console.log(`Employee: ${employeeName}`);',
            'console.log(`Gross Salary: KSh ${grossSalary}`);',
            'console.log(`Tax: KSh ${tax}`);',
            'console.log(`Net Salary: KSh ${netSalary}`);'
          ),
          output:
            'Employee: Philip\nGross Salary: KSh 55000\nTax: KSh 5500\nNet Salary: KSh 49500',
        },

        { type: 'heading', text: 'Trace the execution' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Calculate the gross salary: `calculateGrossSalary(50000, 5000)` returns 55000.',
            'Calculate the tax: `calculateTax(55000)` returns 5500.',
            'Calculate the net salary: `calculateNetSalary(55000, 5500)` returns 49500.',
            'Show the results: the program prints the employee details and the salary calculations.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Why this design works',
          text: 'Each function does one specific task. This makes the program easier to read, test, maintain and reuse.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 9',
    title: 'Your practical assessment',
    minutes: 45,
    intro: [
      {
        type: 'paragraph',
        text: 'Now you prove what you learned. You write a real program from an empty file. It is worth 100 marks. The level is beginner to intermediate.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'Use AI as a buddy, not as a boss',
        text: 'You write the code. A buddy helps you understand. A boss does the work for you. Use AI only as a buddy. The table below shows the difference.',
      },
      {
        type: 'table',
        headers: ['Buddy (allowed)', 'Boss (not allowed)'],
        rows: [
          [
            'Ask it to explain a concept in simple words.',
            'Paste the question and copy the answer.',
          ],
          [
            'Ask it for a different example of a concept.',
            'Ask it to write or finish your code.',
          ],
          [
            'After you wrote and ran your code, ask it to explain an error message you do not understand.',
            'Copy code that you cannot explain line by line.',
          ],
          [
            'After you finish, ask it to review your finished code.',
            'Let it decide how your program works.',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Send your code for review',
        text: 'When your program works, send your code to us. Send it as a file by hitting the contact us button, or email it to webmerchants45@gmail.com. Write your name, "Week 1 Day 3", the output that you got and the part you are not sure about. Do not send a screenshot of your code. Send the code as text. You get feedback on what to improve.',
      },
    ],
    exercises: [
      {
        id: 'w1d3-e1',
        number: 1,
        title: 'Employee payroll management system',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'You are hired to build a simple payroll calculator for a company. The company wants a JavaScript program that calculates the salary of an employee with reusable functions. Use this information:',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const employeeName = "Philip";',
              'const basicSalary = 60000;',
              'const transportAllowance = 8000;',
              'const performanceBonus = 5000;',
              'const taxRate = 0.10;'
            ),
          },
          { type: 'paragraph', text: 'Your program must do these five things:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Calculate the gross salary. Create a function called `calculateGrossSalary()`. It accepts the basic salary, the transport allowance and the performance bonus. It returns the gross salary.',
              'Calculate the tax. Create a function called `calculateTax()`. It accepts the gross salary and the tax rate. It returns the tax amount.',
              'Calculate the net salary. Create a function called `calculateNetSalary()`. It accepts the gross salary and the tax. It returns the net salary.',
              'Check the bonus eligibility. Create an arrow function called `checkBonusEligibility()`. It accepts a performance score. It returns `true` if the score is 80 or above. It returns `false` if the score is below 80. Use this extra variable: `const performanceScore = 85;`',
              'Display the results.',
            ],
          },
          { type: 'paragraph', text: 'The program must display:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'The name of the employee.',
              'The basic salary.',
              'The gross salary.',
              'The tax amount.',
              'The net salary.',
              'The bonus eligibility.',
            ],
          },
          { type: 'paragraph', text: 'Extra requirements:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Use at least one function declaration.',
              'Use at least one function expression.',
              'Use at least one arrow function.',
              'Use parameters and arguments correctly.',
              'Use `return` to pass calculated values between functions.',
              'Use `console.log()` to display the final results.',
              'Do not use unnecessary global variables inside your functions.',
            ],
          },
          { type: 'paragraph', text: 'Expected output:' },
          {
            type: 'code',
            language: 'text',
            code: code(
              'Employee: Philip',
              'Basic Salary: KSh 60000',
              'Gross Salary: KSh 73000',
              'Tax: KSh 7300',
              'Net Salary: KSh 65700',
              'Bonus Eligible: true'
            ),
          },
          {
            type: 'callout',
            variant: 'note',
            title: 'Check your numbers',
            text: '60,000 + 8,000 + 5,000 = 73,000 gross salary. The tax is 7,300. This leaves 65,700 net salary.',
          },
        ],
        hints: [
          'Write one function at a time. Test each function with `console.log()` before you write the next one.',
          'A function that returns a value does not show anything by itself. Store the result in a `const` or put the call inside `console.log()`.',
          'Pass the tax rate into `calculateTax()` as a parameter. Then the function does not depend on a global variable.',
          'An arrow function can return a comparison directly: `(score) => score >= 80`. The comparison already gives `true` or `false`.',
        ],
        solution: [
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const employeeName = "Philip";',
              'const basicSalary = 60000;',
              'const transportAllowance = 8000;',
              'const performanceBonus = 5000;',
              'const taxRate = 0.10;',
              'const performanceScore = 85;',
              '',
              '// Function declaration',
              'function calculateGrossSalary(salary, allowance, bonus) {',
              '    return salary + allowance + bonus;',
              '}',
              '',
              '// Function expression',
              'const calculateTax = function(grossSalary, rate) {',
              '    return grossSalary * rate;',
              '};',
              '',
              '// Arrow functions',
              'const calculateNetSalary = (grossSalary, tax) => grossSalary - tax;',
              'const checkBonusEligibility = (score) => score >= 80;',
              '',
              '// Function calls',
              'const grossSalary = calculateGrossSalary(basicSalary, transportAllowance, performanceBonus);',
              'const tax = calculateTax(grossSalary, taxRate);',
              'const netSalary = calculateNetSalary(grossSalary, tax);',
              'const bonusEligible = checkBonusEligibility(performanceScore);',
              '',
              '// Display results',
              'console.log(`Employee: ${employeeName}`);',
              'console.log(`Basic Salary: KSh ${basicSalary}`);',
              'console.log(`Gross Salary: KSh ${grossSalary}`);',
              'console.log(`Tax: KSh ${tax}`);',
              'console.log(`Net Salary: KSh ${netSalary}`);',
              'console.log(`Bonus Eligible: ${bonusEligible}`);'
            ),
            output: code(
              'Employee: Philip',
              'Basic Salary: KSh 60000',
              'Gross Salary: KSh 73000',
              'Tax: KSh 7300',
              'Net Salary: KSh 65700',
              'Bonus Eligible: true'
            ),
          },
          {
            type: 'paragraph',
            text: 'Your code can look different and still be correct. Check three things. Each function does one task. Each function gets its data through parameters. Each function sends its result out with `return`.',
          },
        ],
      },

      {
        id: 'w1d3-e2',
        number: 2,
        title: 'Rebuild the rent tracker with functions',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'Take your Day 2 tenant rent arrears tracker. Rebuild it with functions. Work in five stages. Do the stages in order.',
          },
          {
            type: 'callout',
            variant: 'note',
            title: 'Start from your own code',
            text: 'Open your own Day 2 solution. You already know the rules and the numbers. Today you change how the code is organised, not what it does.',
          },

          { type: 'heading', text: 'A. Stage 1: write four functions' },
          { type: 'paragraph', text: 'Write the first three as function declarations. Write the fourth as a function expression.' },
          {
            type: 'list',
            ordered: true,
            items: [
              '`calculateLateFee(balance, rate)`. Return 0 if the balance is 0 or less. Otherwise return the balance times the rate.',
              '`getPayment(month)`. Months 1 to 4 return 20000. Months 5 to 7 return 12000. Month 8 returns 0. Months 9 to 12 return 25000.',
              '`getNotice(balance)`. Return `Account clear`, `Reminder`, `Final notice` or `Legal action warning`. Use the same limits as before: 0, 20000 and 40000.',
              '`formatLine(month, fee, payment, balance, notice)`. Write it like this: `const formatLine = function(...) { ... };`',
            ],
          },
          {
            type: 'paragraph',
            text: 'Each function must return the result. `formatLine` returns the text line. Do not print inside any function.',
          },

          { type: 'heading', text: 'B. Stage 2: test each function alone' },
          {
            type: 'paragraph',
            text: 'Call each function with the values in the table. Predict the result first. Then run the call and compare.',
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`calculateLateFee(16400, 0.05)`', '820'],
              ['`calculateLateFee(0, 0.05)`', '0'],
              ['`calculateLateFee(-500, 0.05)`', '0'],
              ['`getPayment(4)`', '20000'],
              ['`getPayment(8)`', '0'],
              ['`getPayment(12)`', '25000'],
              ['`getNotice(0)`', 'Account clear'],
              ['`getNotice(20000)`', 'Reminder'],
              ['`getNotice(20000.01)`', 'Final notice'],
              ['`getNotice(40001)`', 'Legal action warning'],
              [
                '`formatLine(6, 400, 12000, 16400, "Reminder")`',
                'Month 6 | Fee: 400.00 | Paid: 12000 | Balance: 16400.00 | Reminder',
              ],
            ],
          },

          { type: 'heading', text: 'C. Stage 3: rebuild the loop' },
          {
            type: 'paragraph',
            text: 'Write the 12-month loop again. Call your four functions inside it. Follow these rules:',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Each function does one job.',
              'Each function uses `return`. None of them uses `console.log`.',
              'A function may use only its parameters and its own local variables. It must not change a variable outside it.',
              'Use named constants for the rate, the rent and the notice limits.',
              'Keep the loop variable `month`. Remove the extra counters.',
              'Print the line that `formatLine` returns.',
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Self-check',
            text: 'Your final balance must still be 34947.32. The balance of month 8 must still be 46481.00. If a number changes, a function has a bug. Test the functions alone again.',
          },

          { type: 'heading', text: 'D. Stage 4: scope question' },
          {
            type: 'paragraph',
            text: 'Answer this before you run it. Say why.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'let balance = 100;',
              '',
              'function addFee() {',
              '  let balance = 50;',
              '  balance = balance + 5;',
              '  return balance;',
              '}',
              '',
              'console.log(addFee());',
              'console.log(balance);'
            ),
          },
          {
            type: 'paragraph',
            text: 'What does each line print? Which `balance` does the function change?',
          },

          { type: 'heading', text: 'E. Stage 5: explain in your own words' },
          { type: 'paragraph', text: 'Write one sentence for each question:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is the difference between a parameter and an argument?',
              'What does `return` do? What happens to the code after it?',
              'Why is it better to return a value than to print it inside the function?',
            ],
          },

          { type: 'heading', text: 'F. Send us for review' },
          { type: 'paragraph', text: 'Send these four things:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Your Stage 2 predictions.',
              'Your Stage 4 answer.',
              'Your code.',
              'Your Stage 5 sentences.',
            ],
          },
        ],
        hints: [
          'Do Stage 1 and Stage 2 before you touch the loop. A function that fails its test will break the loop.',
          'A function that returns early does not need an `else`. `if (balance <= 0) { return 0; }` followed by `return balance * rate;` is enough.',
          'Declare `let balance = 0;` before the loop. In the loop, work out the fee, then the payment, then update the balance, then the notice. The order of the steps is the same as on Day 2.',
          'For Stage 4, find where each `balance` is declared. Two different variables share one name.',
        ],
        solution: [
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const MONTHLY_RENT = 20000;',
              'const LATE_FEE_RATE = 0.05;',
              '',
              'function calculateLateFee(balance, rate) {',
              '    if (balance <= 0) {',
              '        return 0;',
              '    }',
              '    return balance * rate;',
              '}',
              '',
              'function getPayment(month) {',
              '    if (month <= 4) {',
              '        return 20000;',
              '    } else if (month <= 7) {',
              '        return 12000;',
              '    } else if (month === 8) {',
              '        return 0;',
              '    }',
              '    return 25000;',
              '}',
              '',
              'function getNotice(balance) {',
              '    const reminderLimit = 20000;',
              '    const finalNoticeLimit = 40000;',
              '',
              '    if (balance <= 0) {',
              '        return "Account clear";',
              '    } else if (balance <= reminderLimit) {',
              '        return "Reminder";',
              '    } else if (balance <= finalNoticeLimit) {',
              '        return "Final notice";',
              '    }',
              '    return "Legal action warning";',
              '}',
              '',
              'const formatLine = function(month, fee, payment, balance, notice) {',
              '    return `Month ${month} | Fee: ${fee.toFixed(2)} | Paid: ${payment} | Balance: ${balance.toFixed(2)} | ${notice}`;',
              '};',
              '',
              'let balance = 0;',
              '',
              'for (let month = 1; month <= 12; month++) {',
              '    const fee = calculateLateFee(balance, LATE_FEE_RATE);',
              '    const payment = getPayment(month);',
              '',
              '    balance = balance + fee + MONTHLY_RENT - payment;',
              '',
              '    const notice = getNotice(balance);',
              '',
              '    console.log(formatLine(month, fee, payment, balance, notice));',
              '}'
            ),
            output: code(
              'Month 1 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 2 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 3 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 4 | Fee: 0.00 | Paid: 20000 | Balance: 0.00 | Account clear',
              'Month 5 | Fee: 0.00 | Paid: 12000 | Balance: 8000.00 | Reminder',
              'Month 6 | Fee: 400.00 | Paid: 12000 | Balance: 16400.00 | Reminder',
              'Month 7 | Fee: 820.00 | Paid: 12000 | Balance: 25220.00 | Final notice',
              'Month 8 | Fee: 1261.00 | Paid: 0 | Balance: 46481.00 | Legal action warning',
              'Month 9 | Fee: 2324.05 | Paid: 25000 | Balance: 43805.05 | Legal action warning',
              'Month 10 | Fee: 2190.25 | Paid: 25000 | Balance: 40995.30 | Legal action warning',
              'Month 11 | Fee: 2049.77 | Paid: 25000 | Balance: 38045.07 | Final notice',
              'Month 12 | Fee: 1902.25 | Paid: 25000 | Balance: 34947.32 | Final notice'
            ),
          },
          {
            type: 'paragraph',
            text: 'Stage 4 answer: the first line prints 55 and the second line prints 100. The function has its own local `balance`, with a value of 50. It adds 5 to that local variable. The global `balance` is a different variable, so it stays 100.',
          },
          {
            type: 'paragraph',
            text: 'Stage 5 model answers. A parameter is a name in the function definition. An argument is the real value you pass when you call the function. `return` sends a value back to the caller and ends the function, so the code after it never runs. Returning a value lets other code store it and reuse it. A printed value is lost after it shows on the screen.',
          },
        ],
      },
    ],
  },

  keyTakeaways: [
    'A function is a reusable block of code. Declaring a function does not run it. You must call it.',
    'A parameter is a placeholder in the function. An argument is the real value you pass in when you call the function.',
    'JavaScript matches arguments to parameters by position. A missing argument gives `undefined`, unless you set a default parameter.',
    '`return` sends a value back from a function so that you can store it and reuse it. `console.log()` only shows information.',
    'Variables that you declare inside a function are local. Variables outside a function are global to that function.',
    'A function expression stores a function in a variable. An arrow function is a shorter way to write one.',
    'Small functions that each do one task make your program easier to read, test and reuse.',
    'AI is your buddy, not your boss. You write the code.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node payroll.js`. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: Functions',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions',
      description: 'The official guide to JavaScript functions.',
    },
    {
      label: 'MDN: Arrow functions',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions',
      description: 'The official reference for arrow functions.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%201%20Day%203%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 1, day: 2 },
  next: null,
}