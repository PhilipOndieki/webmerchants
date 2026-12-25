// Project JS, Week 1, Day 5: Arrow Functions, Callbacks and Array Methods

import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week1Day5: LessonDay = {
  course: 'project-js',
  week: 1,
  day: 5,
  lessonNumber: 5,
  title: 'Arrow Functions and Callbacks',
  seoTitle: 'JavaScript Arrow Functions and Callbacks Explained | Project JS Week 1 Day 5',
  description:
    'Learn JavaScript arrow functions, implicit return, callback functions and how to use them with forEach, map, filter, find and reduce. Free lesson with a real employee bonus example.',
  estimatedMinutes: 155,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Day 5 of Project JavaScript. This is the last day of Week 1.',
    },
    {
      type: 'paragraph',
      text: 'Today you bring together everything from this week. You use objects, arrays and functions in one program. You also learn to write cleaner and reusable code.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter.',
    },
  ],

  objectives: [
    'Write and understand arrow functions.',
    'Pass functions as arguments to other functions.',
    'Explain what a callback is.',
    'Use arrow functions with array methods.',
    'Combine objects, arrays and functions in practical applications.',
    'Write cleaner and reusable JavaScript code.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'arrow-functions',
      part: 'Part 1',
      title: 'Understanding arrow functions',
      minutes: 35,
      blocks: [
        { type: 'heading', text: '1.1 What is an arrow function?' },
        {
          type: 'paragraph',
          text: 'An arrow function is another way to write a JavaScript function. Look at this traditional function:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser(name) {',
            '    return `Hello, ${name}`;',
            '}',
            '',
            'console.log(greetUser("Philip"));'
          ),
          output: 'Hello, Philip',
        },
        { type: 'paragraph', text: 'Write the same function with arrow function syntax:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const greetUser = (name) => {',
            '    return `Hello, ${name}`;',
            '};',
            '',
            'console.log(greetUser("Philip"));'
          ),
          output: 'Hello, Philip',
        },
        {
          type: 'paragraph',
          text: 'The output is the same. Only the way you write the function is different.',
        },

        { type: 'heading', text: '1.2 Understanding the syntax' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const greetUser = (name) => {',
            '    return `Hello, ${name}`;',
            '};'
          ),
        },
        { type: 'paragraph', text: 'Break it into parts:' },
        {
          type: 'table',
          headers: ['Code', 'Meaning'],
          rows: [
            ['`const`', 'Declares a variable.'],
            ['`greetUser`', 'The name of the variable that holds the function.'],
            ['`=`', 'Assigns a value.'],
            ['`(name)`', 'The function parameter.'],
            ['`=>`', 'The arrow function operator.'],
            ['`{}`', 'The body of the function.'],
            ['`return`', 'Sends a result back.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Think of `=>` as the symbol that introduces the instructions of the function.',
        },

        { type: 'heading', text: '1.3 Multiple parameters' },
        { type: 'paragraph', text: 'An arrow function can have more than one parameter.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const calculateTotal = (price, quantity) => {',
            '    return price * quantity;',
            '};',
            '',
            'const total = calculateTotal(500, 3);',
            '',
            'console.log(total);'
          ),
          output: '1500',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`price` receives 500.',
            '`quantity` receives 3.',
            'The function multiplies the two values.',
            '`return` sends the result back.',
          ],
        },

        { type: 'heading', text: '1.4 One parameter' },
        {
          type: 'paragraph',
          text: 'When there is only one parameter, you can leave out the parentheses.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const calculateBonus = salary => {',
            '    return salary * 0.10;',
            '};',
            '',
            'console.log(calculateBonus(60000));'
          ),
          output: '6000',
        },
        { type: 'paragraph', text: 'Both versions are correct:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            '// With parentheses',
            'const calculateBonus = (salary) => {',
            '    return salary * 0.10;',
            '};',
            '',
            '// Without parentheses',
            'const calculateBonus = salary => {',
            '    return salary * 0.10;',
            '};'
          ),
          caption: 'Do not run these two together. They use the same name. Use one of them.',
        },
        {
          type: 'paragraph',
          text: 'For consistency and readability, it is fine to keep the parentheses.',
        },

        { type: 'heading', text: '1.5 Implicit return' },
        {
          type: 'paragraph',
          text: 'This is an important feature of arrow functions. Look at this function:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const calculateBonus = (salary) => {',
            '    return salary * 0.10;',
            '};'
          ),
        },
        { type: 'paragraph', text: 'You can make it shorter:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const calculateBonus = salary => salary * 0.10;',
            '',
            'console.log(calculateBonus(60000));'
          ),
          output: '6000',
        },
        {
          type: 'paragraph',
          text: 'This is an implicit return. When the function has only one expression and no curly braces, JavaScript returns the result for you.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Be careful',
          text: 'If you add curly braces, you must write `return` yourself. Without `return`, the function gives back `undefined`.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const calculateBonus = salary => {',
            '    salary * 0.10;',
            '};',
            '',
            'console.log(calculateBonus(60000));'
          ),
          output: 'undefined',
          caption: 'This function has curly braces but no return, so it does not return the calculation.',
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'callbacks',
      part: 'Part 2',
      title: 'Callback functions',
      minutes: 20,
      blocks: [
        { type: 'heading', text: '2.1 What is a callback?' },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Callback',
          text: 'A callback is a function that you pass as an argument to another function.',
        },
        {
          type: 'paragraph',
          text: 'This can sound hard, so use a simple example. First, a function that welcomes a person:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser(name) {',
            '    return `Hello, ${name}`;',
            '}'
          ),
        },
        {
          type: 'paragraph',
          text: 'Now write another function. It receives a name and a second function:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function processUser(name, callback) {',
            '    return callback(name);',
            '}'
          ),
        },
        { type: 'paragraph', text: 'Call it like this:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function greetUser(name) {',
            '    return `Hello, ${name}`;',
            '}',
            '',
            'function processUser(name, callback) {',
            '    return callback(name);',
            '}',
            '',
            'const message = processUser("Philip", greetUser);',
            '',
            'console.log(message);'
          ),
          output: 'Hello, Philip',
        },
        { type: 'paragraph', text: 'What happened?' },
        {
          type: 'list',
          ordered: true,
          items: [
            'We called `processUser()`.',
            'We passed `"Philip"` as the first argument.',
            'We passed `greetUser` as the second argument.',
            '`processUser()` received `greetUser` in its `callback` parameter.',
            '`callback(name)` ran the `greetUser` function.',
          ],
        },
        { type: 'paragraph', text: 'See the flow:' },
        {
          type: 'code',
          language: 'text',
          code: code(
            'processUser("Philip", greetUser)',
            '        |',
            '        v',
            'callback("Philip")',
            '        |',
            '        v',
            'greetUser("Philip")',
            '        |',
            '        v',
            '"Hello, Philip"   (the returned result)'
          ),
        },

        { type: 'heading', text: '2.2 Pass an arrow function as a callback' },
        {
          type: 'paragraph',
          text: 'You do not have to declare the callback separately. You can pass an arrow function directly.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function processSalary(salary, callback) {',
            '    return callback(salary);',
            '}',
            '',
            'const result = processSalary(60000, (salary) => {',
            '    return salary * 0.10;',
            '});',
            '',
            'console.log(result);'
          ),
          output: '6000',
        },
        {
          type: 'paragraph',
          text: 'The arrow function goes straight into `processSalary()`. Developers use this style all the time in modern JavaScript.',
        },

        { type: 'heading', text: '2.3 Passing a function versus calling a function' },
        { type: 'paragraph', text: 'Compare these two examples.' },
        { type: 'paragraph', text: 'Passing a function:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'processUser("Philip", greetUser);',
        },
        { type: 'paragraph', text: 'You pass the function itself. Calling a function:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'processUser("Philip", greetUser("Philip"));',
        },
        {
          type: 'paragraph',
          text: 'Here `greetUser("Philip")` runs at once. JavaScript passes its returned value, which is a text, not the function. Then `callback(name)` tries to run a text as a function and the program fails with `TypeError: callback is not a function`.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Remember',
          text: '`greetUser` is the function. `greetUser()` is the result of running the function. When you pass a callback, write the name without parentheses.',
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'array-methods',
      part: 'Part 3',
      title: 'Functions with array methods',
      minutes: 20,
      blocks: [
        {
          type: 'paragraph',
          text: 'This is where everything starts to come together. You already know these array methods:',
        },
        {
          type: 'list',
          ordered: false,
          items: ['`forEach()`', '`map()`', '`filter()`', '`find()`', '`reduce()`'],
        },
        {
          type: 'paragraph',
          text: 'Today you use arrow functions as the callbacks for them.',
        },

        { type: 'heading', text: '3.1 forEach() with arrow functions' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary"];',
            '',
            'employees.forEach((employee) => {',
            '    console.log(employee);',
            '});'
          ),
          output: 'Philip\nDaniel\nMary',
        },
        {
          type: 'paragraph',
          text: 'The arrow function is an argument of `forEach()`. For every employee, the callback runs.',
        },

        { type: 'heading', text: '3.2 map()' },
        { type: 'paragraph', text: 'Suppose you have employee salaries:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 40000, 50000];',
            '',
            'const increasedSalaries = salaries.map((salary) => {',
            '    return salary + 5000;',
            '});',
            '',
            'console.log(increasedSalaries);'
          ),
          output: '[ 35000, 45000, 55000 ]',
        },
        { type: 'paragraph', text: 'You can make it shorter with an implicit return:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 40000, 50000];',
            '',
            'const increasedSalaries = salaries.map(salary => salary + 5000);',
            '',
            'console.log(increasedSalaries);'
          ),
          output: '[ 35000, 45000, 55000 ]',
        },

        { type: 'heading', text: '3.3 filter()' },
        {
          type: 'paragraph',
          text: 'Suppose you want the salaries of KSh 50,000 or more.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 40000, 50000, 60000];',
            '',
            'const highEarners = salaries.filter(salary => salary >= 50000);',
            '',
            'console.log(highEarners);'
          ),
          output: '[ 50000, 60000 ]',
        },
        {
          type: 'paragraph',
          text: 'The callback returns a Boolean for each salary:',
        },
        {
          type: 'list',
          ordered: false,
          items: ['`true`: keep the item.', '`false`: leave the item out.'],
        },

        { type: 'heading', text: '3.4 find()' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", salary: 60000 },',
            '    { name: "Daniel", salary: 40000 },',
            '    { name: "Mary", salary: 70000 }',
            '];',
            '',
            'const employee = employees.find(person => person.name === "Mary");',
            '',
            'console.log(employee);'
          ),
          output: "{ name: 'Mary', salary: 70000 }",
        },
        {
          type: 'paragraph',
          text: 'The callback checks each employee until it finds the first match.',
        },

        { type: 'heading', text: '3.5 reduce()' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 40000, 50000];',
            '',
            'const totalSalary = salaries.reduce((total, salary) => {',
            '    return total + salary;',
            '}, 0);',
            '',
            'console.log(totalSalary);'
          ),
          output: '120000',
        },
        { type: 'paragraph', text: 'The callback receives two important values:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`total`: the accumulated result.',
            '`salary`: the current item.',
            'The starting value is `0`.',
          ],
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'combining',
      part: 'Part 4',
      title: 'Combining objects, arrays and functions',
      minutes: 20,
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Take a 10 minute break',
          text: 'Stand up. Drink water. Look away from the screen. Then come back for the practical part.',
        },
        {
          type: 'paragraph',
          text: 'Now build something closer to a real application. A company wants to calculate employee bonuses. First, create the employee records:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    {',
            '        name: "Philip",',
            '        salary: 60000,',
            '        performanceScore: 85',
            '    },',
            '    {',
            '        name: "Daniel",',
            '        salary: 45000,',
            '        performanceScore: 72',
            '    },',
            '    {',
            '        name: "Mary",',
            '        salary: 70000,',
            '        performanceScore: 95',
            '    }',
            '];'
          ),
        },

        { type: 'heading', text: '4.1 Create a bonus calculation function' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const calculateBonus = (employee) => {',
            '    if (employee.performanceScore >= 90) {',
            '        return employee.salary * 0.15;',
            '    } else if (employee.performanceScore >= 80) {',
            '        return employee.salary * 0.10;',
            '    } else if (employee.performanceScore >= 70) {',
            '        return employee.salary * 0.05;',
            '    } else {',
            '        return 0;',
            '    }',
            '};'
          ),
        },
        {
          type: 'paragraph',
          text: 'The function receives a whole employee object. So it can read `employee.name`, `employee.salary` and `employee.performanceScore`.',
        },

        { type: 'heading', text: '4.2 Make a salary report with map()' },
        {
          type: 'paragraph',
          text: 'Use the `employees` array and the `calculateBonus` function from above:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaryReport = employees.map((employee) => {',
            '    const bonus = calculateBonus(employee);',
            '',
            '    return {',
            '        name: employee.name,',
            '        salary: employee.salary,',
            '        bonus: bonus,',
            '        totalSalary: employee.salary + bonus',
            '    };',
            '});',
            '',
            'console.log(salaryReport);'
          ),
          output: code(
            '[',
            "  { name: 'Philip', salary: 60000, bonus: 6000, totalSalary: 66000 },",
            "  { name: 'Daniel', salary: 45000, bonus: 2250, totalSalary: 47250 },",
            "  { name: 'Mary', salary: 70000, bonus: 10500, totalSalary: 80500 }",
            ']'
          ),
        },
        { type: 'paragraph', text: 'The results in a table:' },
        {
          type: 'table',
          headers: ['Employee', 'Salary', 'Bonus', 'Total'],
          rows: [
            ['Philip', '60,000', '6,000', '66,000'],
            ['Daniel', '45,000', '2,250', '47,250'],
            ['Mary', '70,000', '10,500', '80,500'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Notice something important. We pass the employee object into `calculateBonus()` from inside the `map()` callback. This is what happens:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '`map()` visits an employee.',
            'It passes that employee object to the callback.',
            'The callback calls `calculateBonus(employee)`.',
            'The bonus function calculates the bonus.',
            '`map()` puts the returned report object in a new array.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'The big picture',
          text: 'This is how functions, callbacks, objects and arrays work together.',
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'common-mistakes',
      part: 'Part 5',
      title: 'Important concepts and common mistakes',
      minutes: 15,
      blocks: [
        { type: 'heading', text: '5.1 Arrow functions do not have their own this' },
        {
          type: 'paragraph',
          text: 'Traditional functions and arrow functions behave in a different way with `this`. An arrow function does not make its own `this`. It uses the `this` of the code around it.',
        },
        { type: 'paragraph', text: 'For now, remember two things:' },
        {
          type: 'list',
          ordered: false,
          items: [
            'Use an ordinary method when you need the context of the object.',
            'Be careful when you use an arrow function as an object method that relies on `this`.',
          ],
        },
        { type: 'paragraph', text: 'This is a good way to write an object method that uses `this`:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '',
            '    introduce() {',
            '        return `My name is ${this.name}`;',
            '    }',
            '};',
            '',
            'console.log(employee.introduce());'
          ),
          output: 'My name is Philip',
        },

        { type: 'heading', text: '5.2 return is not console.log' },
        { type: 'paragraph', text: 'This function returns a value that other parts of your program can use:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const calculateTotal = (a, b) => {', '    return a + b;', '};'),
        },
        { type: 'paragraph', text: 'This function shows the result but it returns `undefined`:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const calculateTotal = (a, b) => {', '    console.log(a + b);', '};'),
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Why this matters',
          text: 'This difference is very important when you use `map()`, `filter()` and `reduce()`. If the callback does not return a value, you get `undefined` in your result.',
        },

        { type: 'heading', text: '5.3 Avoid unnecessary complexity' },
        { type: 'paragraph', text: 'Instead of this:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const isEligible = (score) => {',
            '    if (score >= 80) {',
            '        return true;',
            '    } else {',
            '        return false;',
            '    }',
            '};'
          ),
        },
        { type: 'paragraph', text: 'You can write this:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const isEligible = score => score >= 80;',
        },
        {
          type: 'paragraph',
          text: 'The comparison already gives a Boolean.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 6',
    title: 'Knowledge check',
    minutes: 45,
    intro: [
      {
        type: 'paragraph',
        text: 'Before you try a practical exercise, make sure you can explain the main ideas of today.',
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
        text: 'When your program works, send your code as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. Write your name, "Week 1 Day 5", the output that you got and the part you are not sure about. You get feedback on what to improve.',
      },
    ],
    exercises: [
      {
        id: 'w1d5-e1',
        number: 1,
        title: 'Knowledge check',
        type: 'identify',
        prompt: [
          {
            type: 'paragraph',
            text: 'Answer each question in your own words. Write one or two sentences for each. Do not look at the lesson on your first try.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is the difference between a traditional function and an arrow function?',
              'What does the `=>` operator represent?',
              'What is a callback function?',
              'What is the difference between `greetUser` and `greetUser()` when you pass a function?',
              'Why do we use `return` inside a `map()` callback?',
              'What happens if a callback inside `filter()` returns `false`?',
              'Can an arrow function be a callback?',
              'Why do we pass a whole employee object into a function and not each property separately?',
            ],
          },
          
        ],
        hints: [
          'For question 4, think about which one runs the function and which one only points to it.',
          'For questions 5 and 6, think about what the new array holds after `map()` and after `filter()`.',
        ],
        solution: [],
      }, 
      {
        id: 'w1d5-e2',
        number: 2,
        title: 'Practical scenario: client invoice tracker',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'A small agency tracks client invoices. This problem uses arrow functions, callbacks and array methods together.',
          },

          { type: 'heading', text: 'A. Data' },
          {
            type: 'paragraph',
            text: 'Use `"use strict";` on line 1. Then paste this array:',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const invoices = [',
              '    { id: "INV-001", client: "Mama Lucy Bakery", amount: 45000, paid: 45000, daysOverdue: 0 },',
              '    { id: "INV-002", client: "Kamau Hardware", amount: 80000, paid: 30000, daysOverdue: 12 },',
              '    { id: "INV-003", client: "Zawadi Salon", amount: 25000, paid: 0, daysOverdue: 35 },',
              '    { id: "INV-004", client: "Tembo Logistics", amount: 120000, paid: 60000, daysOverdue: 0 },',
              '    { id: "INV-005", client: "Neema School", amount: 60000, paid: 60000, daysOverdue: 0 },',
              '    { id: "INV-006", client: "Pwani Cafe", amount: 35000, paid: 5000, daysOverdue: 70 },',
              '];'
            ),
          },

          { type: 'heading', text: 'B. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Write every function as an arrow function stored in a `const`.',
              'Use an implicit return where the body is one expression. Use braces and `return` where you need an `if` chain.',
              'Use no `for` or `while` loops in Parts 3 and 4. Part 2 may use a loop.',
              'Use named constants for the rates and the day limits.',
              'Use `===`. Use `const`. Do not change the original array.',
              'Use one parameter name for one invoice: `invoice`.',
            ],
          },

          { type: 'heading', text: 'C. Part 1: arrow functions' },
          {
            type: 'list',
            ordered: true,
            items: [
              '`getBalance(invoice)` returns amount minus paid.',
              '`isPaid(invoice)` returns `true` or `false`. Use the function above inside it.',
              '`getLateFee(invoice)` returns the late fee. Use the balance and the rules in the table below.',
              '`getStatus(invoice)` returns one of four texts. Check in the order shown below.',
            ],
          },
          { type: 'paragraph', text: 'Late fee rules:' },
          {
            type: 'table',
            headers: ['Days overdue', 'Fee'],
            rows: [
              ['0', '0'],
              ['1 to 30', '2% of the balance'],
              ['31 to 60', '5% of the balance'],
              ['above 60', '10% of the balance'],
            ],
          },
          { type: 'paragraph', text: 'Status rules. Check in this order:' },
          {
            type: 'list',
            ordered: true,
            items: [
              '`Paid` if the balance is 0.',
              '`Critical` if more than 60 days overdue.',
              '`Overdue` if more than 0 days overdue.',
              '`Pending` for the rest.',
            ],
          },
          { type: 'paragraph', text: 'Tests:' },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`getBalance(invoices[1])`', '50000'],
              ['`isPaid(invoices[0])`', 'true'],
              ['`isPaid(invoices[1])`', 'false'],
              ['`getLateFee(invoices[1])`', '1000'],
              ['`getLateFee(invoices[2])`', '1250'],
              ['`getLateFee(invoices[5])`', '3000'],
              ['`getLateFee(invoices[3])`', '0'],
              ['`getStatus(invoices[3])`', 'Pending'],
              ['`getStatus(invoices[5])`', 'Critical'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Edge tests. Use an object that you make yourself: `{ amount: 10000, paid: 0, daysOverdue: X }`.',
          },
          {
            type: 'table',
            headers: ['daysOverdue', 'Expected fee'],
            rows: [
              ['30', '200'],
              ['31', '500'],
              ['60', '500'],
              ['61', '1000'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Also test `{ amount: 10000, paid: 10000, daysOverdue: 40 }`. The expected fee is 0.',
          },

          { type: 'heading', text: 'D. Part 2: write your own callback function' },
          {
            type: 'paragraph',
            text: 'Write `countMatching(list, callback)`. It goes through the list and counts the items where `callback(item)` returns `true`. Return the count.',
          },
          { type: 'paragraph', text: 'Tests:' },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`countMatching(invoices, isPaid)`', '2'],
              ['`countMatching(invoices, invoice => invoice.daysOverdue > 30)`', '2'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Predict, then run. What happens with `countMatching(invoices, isPaid())`? Say why. The lesson explains the difference between passing and calling.',
          },

          { type: 'heading', text: 'E. Part 3: array methods with arrow functions' },
          { type: 'paragraph', text: 'Write each result in a variable. Print it.' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`forEach`: print one line per invoice, for example `INV-002 | Kamau Hardware | Overdue`.',
              '`filter`: `overdueInvoices` has the invoices with a balance above 0 and more than 0 days overdue.',
              '`map`: `report` is an array of new objects. Each object has `id`, `client`, `balance`, `lateFee`, `amountDue` and `status`. `amountDue` is the balance plus the late fee. Use your functions inside the callback.',
              '`reduce`: `totalBilled`, `totalPaid`, `totalLateFees` and `totalDue`. Take `totalDue` from the `report` array.',
              '`reduce` returning an object: `largestDue` is the whole invoice object with the largest amount due. Use the pattern from the Day 4 test.',
              '`find`: the first invoice with the status `Critical`. Then try the id `INV-999`.',
              'One chain: an array of the client names of the overdue invoices. Use `filter` and `map`.',
            ],
          },

          { type: 'heading', text: 'F. Part 4: put it together' },
          {
            type: 'paragraph',
            text: 'Write `summarise(invoiceList)`. It returns an object. It does not print. The object has:',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              '`totalBilled`, `totalPaid`, `totalLateFees`, `totalDue`.',
              '`collectionRate`: total paid divided by total billed, as a percentage with 2 decimals.',
              '`overdueCount`.',
              '`largestDueClient`: the client name.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Then print each value in one labeled line. Use the function result, not a copy of the logic.',
          },

          { type: 'heading', text: 'G. Part 5: checks' },
          {
            type: 'paragraph',
            text: 'No expected values are given for Parts 3 and 4. Work them out by hand from the data first. Then compare.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Check 1: `totalDue` equals `totalBilled - totalPaid + totalLateFees`. Print a label and `true` or `false`.',
              'Check 2: `report.length` equals `invoices.length`.',
              'Check 3: count the invoices by status with four `filter` calls. The four counts must add up to `invoices.length`.',
              'Check 4: print `invoices.length`. It must still be 6.',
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
              'const result = [1, 2, 3].forEach(n => n * 2);',
              'console.log(result);'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const double = n => { n * 2 };',
              'const triple = n => n * 3;',
              'console.log(double(4), triple(4));'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const isEligible = score => score >= 80;',
              'console.log(isEligible(90), isEligible(50));'
            ),
          },
          {
            type: 'paragraph',
            text: 'Bonus (optional): what does this print? Think about what `{` means after `=>`.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const makeItem = n => { value: n };',
              'console.log(makeItem(5));'
            ),
          },
          { type: 'paragraph', text: 'Then write one sentence for each:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is a callback?',
              'What is the difference between `isPaid` and `isPaid()` when you give it to another function?',
              'Why does a `map` callback need a `return`?',
            ],
          },

          { type: 'heading', text: 'I. Method' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Build Part 1 first. Run every test.',
              'Write the steps of each part as comments.',
              'Run your file after each change. After a rename, search for the old name.',
              'Run with `"use strict";` on line 1.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },
    ],
  },

  keyTakeaways: [
    'An arrow function is a shorter way to write a function. The `=>` operator separates the parameters from the body.',
    'With one parameter you can leave out the parentheses. With one expression and no curly braces, the function returns the result by itself (implicit return).',
    'If you use curly braces, you must write `return`. Without it, the function gives back `undefined`.',
    'A callback is a function that you pass as an argument to another function.',
    'Pass a callback without parentheses. `greetUser` is the function. `greetUser()` is its result.',
    'Arrow functions are the usual callbacks for `forEach()`, `map()`, `filter()`, `find()` and `reduce()`.',
    'A `map()` callback must return a value. A `filter()` callback must return `true` or `false`.',
    'Arrow functions do not have their own `this`. Use an ordinary method when an object method needs `this`.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node bonuses.js`. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: Arrow functions',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions',
      description: 'The official reference for arrow functions.',
    },
    {
      label: 'MDN: Callback function',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Callback_function',
      description: 'A short definition of callbacks with examples.',
    },
    {
      label: 'MDN: Array map()',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
      description: 'The official reference for the map method.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%201%20Day%205%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 1, day: 4 },
  next: { week: 2, day: 1},
}