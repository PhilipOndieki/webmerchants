// Project JS, Week 2, Day 2: Callbacks and Higher-Order Functions
import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week2Day2: LessonDay = {
  course: 'project-js',
  week: 2,
  day: 2,
  lessonNumber: 7,
  title: 'Callbacks and Higher-Order Functions',
  seoTitle: 'JavaScript Callbacks and Higher-Order Functions Explained | Project JS Week 2 Day 2',
  description:
    'Learn what higher-order functions and callbacks are in JavaScript. Pass functions as arguments, return functions from functions, and see how array methods use callbacks. Free lesson with a practice problem.',
  estimatedMinutes: 200,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Lesson 7 of Project JavaScript.',
    },
    {
      type: 'paragraph',
      text: 'Today you learn that a function is a value, like a number or a text. You can pass it to another function. You can also return it from a function. This idea is behind most of the JavaScript that you see in real projects.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter.',
    },
  ],

  objectives: [
    'Explain what higher-order functions are.',
    'Pass functions as arguments.',
    'Understand how functions can return other functions.',
    'Explain callbacks and how they work.',
    'Use callbacks in practical JavaScript applications.',
    'Understand how array methods use callbacks.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'higher-order-functions',
      part: 'Part 1',
      title: 'What is a higher-order function?',
      minutes: 15,
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          title: 'Higher-order function',
          text: 'A higher-order function is a function that does at least one of these two things: it accepts another function as an argument, or it returns another function as its result.',
        },
        { type: 'paragraph', text: 'Start with a simple example.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser() {',
            '    return "Welcome to the application";',
            '}',
            '',
            'function executeFunction(callback) {',
            '    return callback();',
            '}',
            '',
            'console.log(executeFunction(greetUser));'
          ),
          output: 'Welcome to the application',
        },
        { type: 'paragraph', text: 'Look at what happened, one part at a time.' },
        {
          type: 'code',
          language: 'javascript',
          code: code('function greetUser() {', '    return "Welcome to the application";', '}'),
        },
        { type: 'paragraph', text: 'We made a normal function that returns a message. Now:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('function executeFunction(callback) {', '    return callback();', '}'),
        },
        {
          type: 'paragraph',
          text: 'This function accepts another function as a parameter. The parameter has the name `callback`. Finally:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'executeFunction(greetUser);',
        },
        {
          type: 'paragraph',
          text: 'We pass `greetUser` into `executeFunction`. See that we wrote `greetUser` and not `greetUser()`. This difference is important.',
        },
        {
          type: 'table',
          headers: ['Syntax', 'Meaning'],
          rows: [
            ['`greetUser`', 'Passes the function itself.'],
            ['`greetUser()`', 'Runs the function immediately.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Inside `executeFunction`, `callback()` runs the function that you passed in.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Key point',
          text: '`executeFunction` is a higher-order function because it accepts another function as an argument.',
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'callbacks',
      part: 'Part 2',
      title: 'Understanding callbacks',
      minutes: 25,
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          title: 'Callback',
          text: 'A callback is a function that you pass as an argument to another function. The receiving function runs it.',
        },
        { type: 'paragraph', text: 'Use a simple example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function processEmployee(name, callback) {',
            '',
            '    console.log(`Processing employee: ${name}`);',
            '',
            '    callback();',
            '}',
            '',
            'function employeeCompleted() {',
            '',
            '    console.log("Employee processing completed");',
            '}',
            '',
            'processEmployee("Philip", employeeCompleted);'
          ),
          output: 'Processing employee: Philip\nEmployee processing completed',
        },
        { type: 'paragraph', text: 'How does it work?' },
        {
          type: 'list',
          ordered: true,
          items: [
            '`processEmployee()` receives the name of the employee.',
            'It also receives the `employeeCompleted` function.',
            'It shows the processing message.',
            'It runs the callback.',
            'The callback shows the completion message.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The callback lets us decide what must happen after the main function does its task.',
        },

        { type: 'heading', text: 'Passing arguments to callbacks' },
        { type: 'paragraph', text: 'Callbacks can also receive arguments.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateSalary(basicSalary, callback) {',
            '',
            '    const tax = basicSalary * 0.10;',
            '',
            '    const netSalary = basicSalary - tax;',
            '',
            '    callback(netSalary);',
            '}',
            '',
            'function displaySalary(amount) {',
            '',
            '    console.log(`Net salary: KSh ${amount}`);',
            '}',
            '',
            'calculateSalary(60000, displaySalary);'
          ),
          output: 'Net salary: KSh 54000',
        },
        {
          type: 'paragraph',
          text: 'The line `callback(netSalary);` passes the calculated net salary to the callback function. The callback receives that value in its `amount` parameter.',
        },

        { type: 'heading', text: 'Using arrow functions as callbacks' },
        {
          type: 'paragraph',
          text: 'You do not always need to declare a separate function before you pass it as a callback. You can use an arrow function directly.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function processPayment(amount, callback) {',
            '',
            '    const transactionFee = 100;',
            '',
            '    const total = amount + transactionFee;',
            '',
            '    callback(total);',
            '}',
            '',
            'processPayment(5000, (total) => {',
            '',
            '    console.log(`Total payment: KSh ${total}`);',
            '',
            '});'
          ),
          output: 'Total payment: KSh 5100',
        },
        { type: 'paragraph', text: 'The callback is this:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('(total) => {', '    console.log(`Total payment: KSh ${total}`);', '}'),
        },
        {
          type: 'paragraph',
          text: 'This is an anonymous function, because it has no name. We pass it straight into `processPayment()`.',
        },
        { type: 'heading', text: 'A shorter version' },
        {
          type: 'paragraph',
          text: 'The arrow function has only one statement, so we can make it shorter:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function processPayment(amount, callback) {',
            '    callback(amount + 100);',
            '}',
            '',
            'processPayment(5000, total =>',
            '    console.log(`Total payment: KSh ${total}`)',
            ');'
          ),
          output: 'Total payment: KSh 5100',
        },
        { type: 'paragraph', text: 'Both versions work in the same way.' },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'returning-functions',
      part: 'Part 3',
      title: 'Functions returning other functions',
      minutes: 20,
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Take a 10 minute break',
          text: 'Stand up. Drink water. Look away from the screen. Then come back.',
        },
        {
          type: 'paragraph',
          text: 'Remember the closures lesson from Week 2, Day 1? Today you connect that idea to higher-order functions. A function can return another function.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function createGreeting() {',
            '',
            '    return function(name) {',
            '',
            '        return `Welcome, ${name}`;',
            '',
            '    };',
            '}',
            '',
            'const greet = createGreeting();',
            '',
            'console.log(greet("Philip"));',
            'console.log(greet("Daniel"));'
          ),
          output: 'Welcome, Philip\nWelcome, Daniel',
        },
        { type: 'heading', text: 'Explanation' },
        {
          type: 'list',
          ordered: true,
          items: [
            '`function createGreeting() {` declares the outer function.',
            '`return function(name) { ... }` makes the outer function return another function.',
            '`const greet = createGreeting();` runs the outer function and stores the returned function in `greet`.',
            '`greet("Philip");` runs the returned function and passes `"Philip"` as its argument.',
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Important connection',
          text: 'Higher-order functions can return other functions. Closures let the returned functions keep access to the variables in their outer scope.',
        },
        { type: 'paragraph', text: 'See both ideas together:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function createDiscount(discountRate) {',
            '',
            '    return function(amount) {',
            '',
            '        return amount * discountRate;',
            '',
            '    };',
            '}',
            '',
            'const premiumDiscount = createDiscount(0.15);',
            '',
            'const regularDiscount = createDiscount(0.05);',
            '',
            'console.log(premiumDiscount(20000));',
            'console.log(regularDiscount(20000));'
          ),
          output: '3000\n1000',
        },
        {
          type: 'paragraph',
          text: 'The returned functions remember their own discount rates. This is useful when you build reusable business logic.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'array-methods',
      part: 'Part 4',
      title: 'Higher-order functions in array methods',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'This is where higher-order functions become very useful in everyday JavaScript. Several array methods accept callback functions. You met these in Week 1:',
        },
        {
          type: 'list',
          ordered: false,
          items: ['`forEach()`', '`map()`', '`filter()`', '`find()`', '`reduce()`'],
        },
        { type: 'paragraph', text: 'Now look at them again from today\'s point of view.' },

        { type: 'heading', text: 'A. forEach()' },
        { type: 'paragraph', text: 'It runs a callback for every item of the array.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary"];',
            '',
            'employees.forEach(function(employee) {',
            '',
            '    console.log(employee);',
            '',
            '});'
          ),
          output: 'Philip\nDaniel\nMary',
        },
        { type: 'paragraph', text: 'With an arrow function:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary"];',
            '',
            'employees.forEach(employee => console.log(employee));'
          ),
          output: 'Philip\nDaniel\nMary',
        },

        { type: 'heading', text: 'B. map()' },
        {
          type: 'paragraph',
          text: 'It runs a callback for every item and makes a new array from the returned values.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 45000, 60000];',
            '',
            'const increasedSalaries = salaries.map(salary => salary + 5000);',
            '',
            'console.log(increasedSalaries);'
          ),
          output: '[ 35000, 50000, 65000 ]',
        },

        { type: 'heading', text: 'C. filter()' },
        {
          type: 'paragraph',
          text: 'It uses a callback to decide which items stay in the new array.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 45000, 60000, 25000];',
            '',
            'const highEarners = salaries.filter(salary => salary >= 40000);',
            '',
            'console.log(highEarners);'
          ),
          output: '[ 45000, 60000 ]',
        },

        { type: 'heading', text: 'D. find()' },
        {
          type: 'paragraph',
          text: 'It returns the first item that passes the condition of the callback.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", salary: 60000 },',
            '    { name: "Daniel", salary: 45000 },',
            '    { name: "Mary", salary: 70000 }',
            '];',
            '',
            'const employee = employees.find(employee => employee.name === "Mary");',
            '',
            'console.log(employee);'
          ),
          output: "{ name: 'Mary', salary: 70000 }",
        },

        { type: 'heading', text: 'E. reduce()' },
        {
          type: 'paragraph',
          text: 'It uses a callback to combine the items of an array into one result.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 45000, 60000];',
            '',
            'const totalPayroll = salaries.reduce((total, salary) => {',
            '',
            '    return total + salary;',
            '',
            '}, 0);',
            '',
            'console.log(totalPayroll);'
          ),
          output: '135000',
        },
        {
          type: 'paragraph',
          text: 'The `0` is the starting value of the accumulator (`total`).',
        },

        { type: 'heading', text: 'What happens behind the scenes?' },
        {
          type: 'paragraph',
          text: 'In all these examples, the array method receives a function and runs it. That makes these array methods higher-order functions.',
        },
        {
          type: 'table',
          headers: ['Array method', 'Callback function', 'Result'],
          rows: [
            ['`map()`', '`salary => salary + 5000`', 'A new array of changed items.'],
            ['`filter()`', '`salary => salary >= 40000`', 'A new array of the selected items.'],
            ['`forEach()`', '`employee => console.log(employee)`', 'An action for each item. It returns `undefined`.'],
          ],
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'practical-application',
      part: 'Part 5',
      title: 'Practical application',
      minutes: 20,
      blocks: [
        { type: 'heading', text: 'Employee payroll processing' },
        {
          type: 'paragraph',
          text: 'Now combine callbacks, higher-order functions, objects and arrays. Imagine you have an employee database:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", salary: 60000 },',
            '    { name: "Daniel", salary: 45000 },',
            '    { name: "Mary", salary: 70000 },',
            '    { name: "John", salary: 35000 }',
            '];'
          ),
        },
        { type: 'paragraph', text: 'You want to process the salary of each employee.' },
        { type: 'heading', text: 'A. Step 1: Create a reusable higher-order function' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function processEmployees(employees, callback) {',
            '',
            '    employees.forEach(employee => {',
            '',
            '        callback(employee);',
            '',
            '    });',
            '',
            '}'
          ),
        },
        { type: 'paragraph', text: 'This function accepts:' },
        {
          type: 'list',
          ordered: false,
          items: ['An array of employees.', 'A callback function.'],
        },
        { type: 'heading', text: 'B. Step 2: Create a callback' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function displayEmployee(employee) {',
            '',
            '    console.log(`${employee.name}: KSh ${employee.salary}`);',
            '',
            '}'
          ),
        },
        { type: 'heading', text: 'C. Step 3: Run the higher-order function' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", salary: 60000 },',
            '    { name: "Daniel", salary: 45000 },',
            '    { name: "Mary", salary: 70000 },',
            '    { name: "John", salary: 35000 }',
            '];',
            '',
            'function processEmployees(employees, callback) {',
            '    employees.forEach(employee => {',
            '        callback(employee);',
            '    });',
            '}',
            '',
            'function displayEmployee(employee) {',
            '    console.log(`${employee.name}: KSh ${employee.salary}`);',
            '}',
            '',
            'processEmployees(employees, displayEmployee);'
          ),
          output:
            'Philip: KSh 60000\nDaniel: KSh 45000\nMary: KSh 70000\nJohn: KSh 35000',
        },
        { type: 'heading', text: 'D. Step 4: Reuse the same function for another task' },
        {
          type: 'paragraph',
          text: 'Suppose you want to show the employees who earn at least KSh 50,000:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", salary: 60000 },',
            '    { name: "Daniel", salary: 45000 },',
            '    { name: "Mary", salary: 70000 },',
            '    { name: "John", salary: 35000 }',
            '];',
            '',
            'function processEmployees(employees, callback) {',
            '    employees.forEach(employee => {',
            '        callback(employee);',
            '    });',
            '}',
            '',
            'processEmployees(employees, employee => {',
            '',
            '    if (employee.salary >= 50000) {',
            '',
            '        console.log(employee.name);',
            '',
            '    }',
            '',
            '});'
          ),
          output: 'Philip\nMary',
        },
        {
          type: 'paragraph',
          text: 'See what happened. We did not rewrite `processEmployees()`. We only gave it a different callback.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'The big advantage',
          text: 'This is one of the biggest advantages of higher-order functions: you can reuse them and change what they do.',
        },

        { type: 'heading', text: 'Synchronous and asynchronous callbacks' },
        { type: 'paragraph', text: 'Not all callbacks run immediately.' },
        {
          type: 'paragraph',
          text: 'The examples so far are synchronous. The callback runs as part of the normal flow of the function. JavaScript also supports asynchronous callbacks. For example:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'console.log("First");',
            '',
            'setTimeout(() => {',
            '',
            '    console.log("Second");',
            '',
            '}, 2000);',
            '',
            'console.log("Third");'
          ),
          output: 'First\nThird\nSecond',
        },
        {
          type: 'paragraph',
          text: 'Why? `setTimeout()` schedules the callback to run after about two seconds. JavaScript does not wait. It continues with the rest of the code.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'For later',
          text: 'This is an introduction to asynchronous JavaScript. We study it in more depth in Week 2, Day 5, when we cover Promises and async/await.',
        },
      ],
    },

    // ───────────────────────── PART 6 ─────────────────────────
    {
      id: 'mistakes-summary',
      part: 'Part 6',
      title: 'Common mistakes and summary',
      minutes: 15,
      blocks: [
        { type: 'heading', text: 'Common mistakes' },
        {
          type: 'table',
          headers: ['Mistake', 'Correct understanding'],
          rows: [
            [
              'Passing `displayUser()` instead of `displayUser`',
              'The first one runs the function immediately.',
            ],
            [
              'Thinking every callback is asynchronous',
              'Callbacks can be synchronous or asynchronous.',
            ],
            ['Forgetting the parameters of a callback', 'Pass the values that the callback needs.'],
            ['Thinking `forEach()` returns a new array', 'It returns `undefined`.'],
            ['Thinking `map()` changes the original array', 'It creates a new array.'],
            [
              'Mixing up callbacks and closures',
              'They are related concepts, but they are not the same.',
            ],
          ],
        },

        { type: 'heading', text: 'Lesson summary: key concepts' },
        {
          type: 'cards',
          items: [
            {
              title: 'Higher-order functions',
              text: 'Functions that accept other functions or return functions.',
            },
            {
              title: 'Callbacks',
              text: 'Functions that you pass into other functions so that those functions can run them.',
            },
            {
              title: 'Function arguments',
              text: 'A function can receive other functions in the same way that it receives texts or numbers.',
            },
            {
              title: 'Returning functions',
              text: 'A function can return another function. This gives you reusable behaviour.',
            },
            {
              title: 'Array methods',
              text: '`map()`, `filter()`, `forEach()`, `find()` and `reduce()` all use callbacks.',
            },
          ],
        },

        { type: 'heading', text: 'What comes next?' },
        {
          type: 'paragraph',
          text: 'Week 2, Day 3: Advanced Array Methods. We go deeper into:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`map()`, `filter()` and `reduce()`.',
            '`find()` and `findIndex()`.',
            '`some()` and `every()`.',
            'Chaining array methods.',
            'Practical data processing with arrays of objects.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The focus is on writing cleaner JavaScript that can process real application data.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 7',
    title: 'Practical assessment',
    minutes: 90,
    intro: [
      {
        type: 'paragraph',
        text: 'Now you prove what you learned. Write the program from an empty file.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'Use AI as a buddy, not as a boss',
        text: 'You write the code. Ask AI to explain a concept, to show a different example or to explain an error message after you ran your own code. Do not paste the question and copy the answer. Do not let it write your solution.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Send your code for review',
        text: 'When your program works, send your code as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. Write your name, "Week 2 Day 2", the output that you got and the part you are not sure about. You get feedback on what to improve.',
      },
    ],
    exercises: [
      {
        id: 'w2d2-e1',
        number: 1,
        title: 'Practical scenario: online shop order processing',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'The problem is about callbacks and higher-order functions. The scenario is an online shop that processes orders.',
          },

          { type: 'heading', text: 'A. Data' },
          {
            type: 'paragraph',
            text: 'Put `"use strict";` on line 1. Then paste this array:',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const orders = [',
              '    { id: "ORD-101", customer: "Wanjiru", items: 3, total: 4500, status: "delivered" },',
              '    { id: "ORD-102", customer: "Brian", items: 1, total: 1200, status: "pending" },',
              '    { id: "ORD-103", customer: "Amina", items: 5, total: 9800, status: "pending" },',
              '    { id: "ORD-104", customer: "Peter", items: 2, total: 2600, status: "cancelled" },',
              '    { id: "ORD-105", customer: "Wanjiru", items: 4, total: 7300, status: "delivered" },',
              '    { id: "ORD-106", customer: "Faith", items: 1, total: 800, status: "pending" },',
              '];'
            ),
          },

          { type: 'heading', text: 'B. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Use arrow functions.',
              'A higher-order function must use only its parameters. It must not read `orders` directly.',
              'Give a callback to another function without `()`. Call it only inside the function that receives it.',
              'Use no `for` or `while` loops. Use array methods.',
              'Do not change the original array.',
              'Callback parameters must not share a name with an outer parameter.',
              'Use `const` and `===`.',
            ],
          },

          { type: 'heading', text: 'C. Part 1: write your own higher-order function' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Write `processOrders(list, callback)`. It calls `callback(order)` once for each order. Use `forEach` inside.',
              'Write a callback `printOrder(order)`. It prints `ORD-101: Wanjiru, KSh 4500`.',
              'Call `processOrders(orders, printOrder)`.',
              'Call `processOrders` again with an inline arrow function. It prints only the id of each order with a total of 5000 or more.',
            ],
          },
          { type: 'paragraph', text: 'Expected output of step 3:' },
          {
            type: 'code',
            language: 'text',
            code: code(
              'ORD-101: Wanjiru, KSh 4500',
              'ORD-102: Brian, KSh 1200',
              'ORD-103: Amina, KSh 9800',
              'ORD-104: Peter, KSh 2600',
              'ORD-105: Wanjiru, KSh 7300',
              'ORD-106: Faith, KSh 800'
            ),
          },
          { type: 'paragraph', text: 'Expected output of step 4:' },
          {
            type: 'code',
            language: 'text',
            code: code('ORD-103', 'ORD-105'),
          },
          {
            type: 'paragraph',
            text: 'Say what `processOrders` returns. Why?',
          },

          { type: 'heading', text: 'D. Part 2: a callback that returns a value' },
          {
            type: 'paragraph',
            text: 'Write `sumBy(list, getValue)`. It uses `reduce`. `getValue(item)` tells it which number to add.',
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`sumBy(orders, order => order.total)`', '26200'],
              ['`sumBy(orders, order => order.items)`', '16'],
              ['`sumBy([], order => order.total)`', '0'],
            ],
          },
          {
            type: 'paragraph',
            text: 'One function does two jobs. Say why this is better than writing `sumTotals` and `sumItems`.',
          },

          { type: 'heading', text: 'E. Part 3: functions that return functions' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Write `createStatusFilter(status)`. It returns a function that takes an order and returns `true` if the order has that status.',
              'Write `createMinTotalFilter(min)`. It returns a function that takes an order and returns `true` if the total is at least `min`.',
              'Use them with `filter`. Print the ids.',
            ],
          },
          {
            type: 'table',
            headers: ['Call', 'Expected ids'],
            rows: [
              ['`orders.filter(createStatusFilter("pending"))`', 'ORD-102, ORD-103, ORD-106'],
              ['`orders.filter(createMinTotalFilter(5000))`', 'ORD-103, ORD-105'],
              ['pending and total 5000 or more (two `filter` calls)', 'ORD-103'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Look at the call `createStatusFilter("pending")`. It has `()`. Why is that correct here? Why is `filter(isPending)` also correct?',
          },

          { type: 'heading', text: 'F. Part 4: a function with two callbacks' },
          {
            type: 'paragraph',
            text: 'Write `report(list, filterFn, formatFn)`. It keeps the orders that pass `filterFn`. Then it turns each one into text with `formatFn`. It returns the array of texts.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'report(orders, createStatusFilter("delivered"), order => `${order.id} (${order.customer})`)',
              '// Expected: [ \'ORD-101 (Wanjiru)\', \'ORD-105 (Wanjiru)\' ]',
              '',
              'report(orders, createMinTotalFilter(100000), order => order.id)',
              '// Expected: []'
            ),
          },

          { type: 'heading', text: 'G. Part 5: checks' },
          {
            type: 'paragraph',
            text: 'No expected values are given. Work them out by hand from the data first. Then compare.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Check 1: the total of the delivered orders, plus the pending orders, plus the cancelled orders, equals the total of all orders. Use `sumBy` and `createStatusFilter` for each group.',
              'Check 2: the number of orders in the three groups adds up to `orders.length`.',
              'Check 3: `orders.length` is still 6 after all your calls.',
              'Check 4: call `createStatusFilter("pending")` and `createStatusFilter("delivered")`. Use both. Each must keep its own status. Print `true` or `false`. This proves that two closures do not affect each other.',
            ],
          },

          { type: 'heading', text: 'H. Part 6: predict the output' },
          {
            type: 'paragraph',
            text: 'Answer before you run it. Give a reason for each.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// A',
              'const double = n => n * 2;',
              'console.log([1, 2, 3].map(double));',
              'console.log([1, 2, 3].map(double()));'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// B',
              'const nums = [1, 2, 3];',
              'nums.map(n => n * 10);',
              'console.log(nums);'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// C',
              'console.log("A");',
              'setTimeout(() => console.log("B"), 0);',
              'console.log("C");'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// D',
              'const createGreeting = () => name => `Hi ${name}`;',
              'console.log(createGreeting("Ann"));',
              'console.log(createGreeting()("Ann"));'
            ),
          },
          {
            type: 'paragraph',
            text: 'For C, say why B is not in the middle, even with a delay of 0.',
          },

          { type: 'heading', text: 'I. Part 7: write in your own words' },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is a higher-order function?',
              'What is the difference between a callback and a closure?',
              'In `createStatusFilter`, which variable does the returned function remember?',
            ],
          },

          { type: 'heading', text: 'J. Method' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Do Part 6 first, on paper, before you run it.',
              'Build the parts in order. Run each one.',
              'Run with `"use strict";`. After a rename, search for the old name.',
              'Test that each function works for an empty list too.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },
    ],
  },

  keyTakeaways: [
    'A higher-order function accepts another function as an argument, or returns a function, or both.',
    'A callback is a function that you pass into another function so that the other function runs it.',
    'Pass a callback without parentheses. `greetUser` passes the function. `greetUser()` runs it at once.',
    'A callback can receive arguments. The function that runs it decides which values to pass.',
    'An arrow function passed directly as a callback is an anonymous function.',
    'A function can return another function. With closures, the returned function remembers the variables of its outer function.',
    '`forEach()`, `map()`, `filter()`, `find()` and `reduce()` are higher-order functions. `forEach()` returns `undefined`. `map()` returns a new array.',
    'Callbacks can be synchronous or asynchronous. `setTimeout()` runs its callback later.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node orders.js`. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: First-class function',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/First-class_Function',
      description: 'Why JavaScript functions are values.',
    },
    {
      label: 'MDN: Callback function',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Callback_function',
      description: 'A short definition of callbacks with examples.',
    },
    {
      label: 'MDN: Functions',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions',
      description: 'The official guide to JavaScript functions.',
    },
    {
      label: 'JavaScript.info: Introduction to callbacks',
      url: 'https://javascript.info/callbacks',
      description: 'A clear explanation of callbacks with examples.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%202%20Day%202%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 2, day: 1 },
  next: { week: 2, day: 3 },
}