// Project JS, Week 2, Day 1: Scope and Closures in JavaScript
import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week2Day1: LessonDay = {
  course: 'project-js',
  week: 2,
  day: 1,
  lessonNumber: 6,
  title: 'Scope and Closures',
  seoTitle: 'JavaScript Scope and Closures Explained for Beginners | Project JS Week 2 Day 1',
  description:
    'Learn JavaScript global, function and block scope, lexical scope and the scope chain. Then learn closures with a counter, a bank account and an employee bonus tracker. Free lesson with practice problems.',
  estimatedMinutes: 180,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Week 2 of Project JavaScript. This is Lesson 6.',
    },
    {
      type: 'paragraph',
      text: 'Today you learn where your variables live and who can use them. You also learn closures, one of the most important ideas in JavaScript.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter.',
    },
  ],

  objectives: [
    'Explain global, function and block scope.',
    'Understand where variables can and cannot be accessed.',
    'Explain lexical scope.',
    'Understand how nested functions access variables.',
    'Explain closures and why they are useful.',
    'Write functions that use closures in practical applications.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'understanding-scope',
      part: 'Part 1',
      title: 'Understanding scope',
      minutes: 15,
      blocks: [
        { type: 'paragraph', text: 'First, what does scope mean?' },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Scope',
          text: 'Scope is the area of a JavaScript program where you can use a variable or a function.',
        },
        { type: 'paragraph', text: 'Think about a company:' },
        {
          type: 'list',
          ordered: false,
          items: [
            'The CEO can see information for the whole company.',
            'A department manager can see information for their own department.',
            'An employee can see only the information for their own task.',
          ],
        },
        {
          type: 'paragraph',
          text: 'JavaScript works in a similar way. The scope of a variable decides where you can use it. We start with three types of scope:',
        },
        {
          type: 'list',
          ordered: true,
          items: ['Global scope', 'Function scope', 'Block scope'],
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'global-scope',
      part: 'Part 2',
      title: 'Global scope',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'A variable that you declare outside functions and blocks usually belongs to the global scope. In some JavaScript environments it belongs to the top-level scope of the file.',
        },
        { type: 'paragraph', text: 'Example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const companyName = "Philip Dev Labs";',
            '',
            'function displayCompany() {',
            '    console.log(companyName);',
            '}',
            '',
            'displayCompany();',
            '',
            'console.log(companyName);'
          ),
          output: 'Philip Dev Labs\nPhilip Dev Labs',
        },
        { type: 'heading', text: 'Explanation' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const companyName = "Philip Dev Labs";',
        },
        { type: 'paragraph', text: 'The variable is declared outside the function.' },
        {
          type: 'code',
          language: 'javascript',
          code: code('function displayCompany() {', '    console.log(companyName);', '}'),
        },
        {
          type: 'paragraph',
          text: 'The function can use `companyName` because the variable is in an outer scope.',
        },
        { type: 'code', language: 'javascript', code: 'displayCompany();' },
        { type: 'paragraph', text: 'This runs the function.' },
        { type: 'code', language: 'javascript', code: 'console.log(companyName);' },
        {
          type: 'paragraph',
          text: 'You can also use the variable outside the function, because it is in the outer scope.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Important',
          text: 'Global scope is convenient. But too many global variables make an application hard to maintain, because many parts of the program depend on the same data.',
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'function-scope',
      part: 'Part 3',
      title: 'Function scope',
      minutes: 20,
      blocks: [
        {
          type: 'paragraph',
          text: 'Function scope means that a variable you declare inside a function can be used only inside that function and the functions nested inside it.',
        },
        { type: 'paragraph', text: 'Example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateSalary() {',
            '',
            '    const basicSalary = 60000;',
            '    const transportAllowance = 8000;',
            '',
            '    const grossSalary = basicSalary + transportAllowance;',
            '',
            '    console.log(grossSalary);',
            '}',
            '',
            'calculateSalary();'
          ),
          output: '68000',
        },
        { type: 'paragraph', text: 'Now look at this:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateSalary() {',
            '',
            '    const basicSalary = 60000;',
            '',
            '    console.log(basicSalary);',
            '}',
            '',
            'calculateSalary();',
            '',
            'console.log(basicSalary);'
          ),
          output: '60000\nReferenceError: basicSalary is not defined',
        },
        {
          type: 'paragraph',
          text: 'The last `console.log(basicSalary)` gives a `ReferenceError`. Why? `basicSalary` belongs to the scope of the `calculateSalary()` function. You cannot use it outside that function.',
        },
        { type: 'paragraph', text: 'Picture it like this:' },
        {
          type: 'code',
          language: 'text',
          code: code(
            'Outside the function',
            '    cannot use basicSalary directly',
            '',
            'calculateSalary()          <- function scope',
            '    const basicSalary = 60000;',
            '    const grossSalary = 68000;'
          ),
        },
        {
          type: 'paragraph',
          text: 'Variables that you declare inside a function stay inside its scope.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'block-scope',
      part: 'Part 4',
      title: 'Block scope',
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
          text: 'A block is a section of code inside curly braces `{}`. For example:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'if (true) {',
            '    const employeeName = "Philip";',
            '    let employeeAge = 26;',
            '',
            '    console.log(employeeName);',
            '    console.log(employeeAge);',
            '}'
          ),
          output: 'Philip\n26',
        },
        { type: 'paragraph', text: 'Both variables work inside the block. But what happens outside?' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'if (true) {',
            '    const employeeName = "Philip";',
            '    let employeeAge = 26;',
            '}',
            '',
            'console.log(employeeName);',
            'console.log(employeeAge);'
          ),
          output: 'ReferenceError: employeeName is not defined',
        },
        {
          type: 'paragraph',
          text: 'Both lines give a `ReferenceError`. The program stops at the first error. Why? Because `const` and `let` are block-scoped.',
        },

        { type: 'heading', text: 'What about var?' },
        { type: 'paragraph', text: 'This is where JavaScript gets interesting.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'if (true) {',
            '    var employeeName = "Philip";',
            '}',
            '',
            'console.log(employeeName);'
          ),
          output: 'Philip',
        },
        {
          type: 'paragraph',
          text: 'Unlike `let` and `const`, `var` is not block-scoped. It is function-scoped. At the top level of a script it is global.',
        },
        {
          type: 'table',
          headers: ['Declaration', 'Scope'],
          rows: [
            ['`var`', 'Function scope'],
            ['`let`', 'Block scope'],
            ['`const`', 'Block scope'],
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Practical rule',
          text: 'Use `const` by default. Use `let` when you must assign a new value. Avoid `var` in modern JavaScript, unless you have a specific reason to use it.',
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'lexical-scope',
      part: 'Part 5',
      title: 'Lexical scope',
      minutes: 15,
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          title: 'Lexical scope',
          text: 'Lexical scope describes how JavaScript decides which variables a function can use. It looks at where you wrote the function in the code.',
        },
        { type: 'paragraph', text: 'Use a nested function to see it:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const companyName = "Philip Dev Labs";',
            '',
            'function department() {',
            '',
            '    const departmentName = "Software Development";',
            '',
            '    function displayDetails() {',
            '',
            '        const employeeName = "Philip";',
            '',
            '        console.log(employeeName);',
            '        console.log(departmentName);',
            '        console.log(companyName);',
            '    }',
            '',
            '    displayDetails();',
            '}',
            '',
            'department();'
          ),
          output: 'Philip\nSoftware Development\nPhilip Dev Labs',
        },
        { type: 'paragraph', text: 'Why does this work? Look at the structure:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const companyName = "Philip Dev Labs";',
            '',
            'function department() {',
            '',
            '    const departmentName = "Software Development";',
            '',
            '    function displayDetails() {',
            '',
            '        const employeeName = "Philip";',
            '',
            '    }',
            '}'
          ),
        },
        {
          type: 'paragraph',
          text: 'The `displayDetails()` function is nested inside `department()`. When JavaScript looks for a variable, it searches in this order:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Its own scope.',
            'The scope of the function around it.',
            'The next outer scope.',
            'In the end, the global scope.',
          ],
        },
        { type: 'paragraph', text: 'This is called the scope chain.' },
        {
          type: 'code',
          language: 'text',
          code: code(
            'Global scope',
            '    companyName',
            '    department()',
            '        departmentName',
            '        displayDetails()',
            '            employeeName'
          ),
          caption: 'The scope chain of the example. The innermost function can see everything above it.',
        },
        {
          type: 'paragraph',
          text: 'The innermost function can use the variables of all the scopes around it. The reverse is not automatic. For example, `department()` cannot use `employeeName` directly, because that variable exists inside `displayDetails()`.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Remember',
          text: 'Inner functions can use variables from outer scopes. Outer functions cannot automatically use variables that you declare inside inner functions.',
        },
      ],
    },

    // ───────────────────────── PART 6 ─────────────────────────
    {
      id: 'closures',
      part: 'Part 6',
      title: 'Closures',
      minutes: 20,
      blocks: [
        { type: 'paragraph', text: 'Now you meet one of the most important concepts in JavaScript.' },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Closure',
          text: 'A closure happens when an inner function remembers and keeps using the variables of its outer function, even after the outer function has finished.',
        },
        { type: 'paragraph', text: 'Go step by step.' },

        { type: 'heading', text: 'Example 1: A simple closure' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function createCounter() {',
            '',
            '    let count = 0;',
            '',
            '    function increaseCounter() {',
            '',
            '        count++;',
            '',
            '        console.log(count);',
            '    }',
            '',
            '    return increaseCounter;',
            '}',
            '',
            'const counter = createCounter();',
            '',
            'counter();',
            'counter();',
            'counter();'
          ),
          output: '1\n2\n3',
        },

        { type: 'heading', text: 'Break it down' },
        { type: 'heading', text: 'A. Step 1: Create the outer function' },
        {
          type: 'code',
          language: 'javascript',
          code: code('function createCounter() {', '', '    let count = 0;', '', '}'),
        },
        {
          type: 'paragraph',
          text: 'We create a variable called `count` and give it the starting value 0.',
        },
        { type: 'heading', text: 'B. Step 2: Create the inner function' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function increaseCounter() {',
            '',
            '    count++;',
            '',
            '    console.log(count);',
            '}'
          ),
        },
        {
          type: 'paragraph',
          text: 'The inner function reads and changes `count`. See that `count` is not declared inside `increaseCounter()`. It comes from the outer function.',
        },
        { type: 'heading', text: 'C. Step 3: Return the inner function' },
        { type: 'code', language: 'javascript', code: 'return increaseCounter;' },
        { type: 'paragraph', text: 'Pay attention to this:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`return increaseCounter` returns the function itself.',
            '`return increaseCounter()` would run the function and return its result.',
          ],
        },
        { type: 'paragraph', text: 'These two are different.' },
        { type: 'heading', text: 'D. Step 4: Store the returned function' },
        { type: 'code', language: 'javascript', code: 'const counter = createCounter();' },
        {
          type: 'paragraph',
          text: 'The outer function runs and returns `increaseCounter`. We store the returned function in `counter`.',
        },
        { type: 'heading', text: 'E. Step 5: Run the returned function' },
        {
          type: 'code',
          language: 'javascript',
          code: code('counter();', 'counter();', 'counter();'),
        },
        {
          type: 'paragraph',
          text: 'Each call increases the same `count` variable. `createCounter()` already finished. But the returned function still has access to the variable around it. That is a closure.',
        },

        { type: 'heading', text: 'Why are closures useful?' },
        {
          type: 'paragraph',
          text: 'Closures let us keep data between function calls without showing that data to the rest of the application. Look at a simple bank account:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function createBankAccount() {',
            '',
            '    let balance = 10000;',
            '',
            '    function deposit(amount) {',
            '',
            '        balance += amount;',
            '',
            '        return balance;',
            '    }',
            '',
            '    function withdraw(amount) {',
            '',
            '        if (amount > balance) {',
            '            return "Insufficient funds";',
            '        }',
            '',
            '        balance -= amount;',
            '',
            '        return balance;',
            '    }',
            '',
            '    function checkBalance() {',
            '',
            '        return balance;',
            '    }',
            '',
            '    return {',
            '        deposit,',
            '        withdraw,',
            '        checkBalance',
            '    };',
            '}'
          ),
        },
        { type: 'paragraph', text: 'Create an account, then deposit, withdraw and check the balance:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const account = createBankAccount();',
            '',
            'console.log(account.deposit(5000));',
            'console.log(account.withdraw(3000));',
            'console.log(account.checkBalance());'
          ),
          output: '15000\n12000\n12000',
          caption: 'Run this together with the createBankAccount function above.',
        },
        { type: 'paragraph', text: 'What makes this interesting? The variable `balance` is declared inside `createBankAccount()`. You cannot reach it directly:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'console.log(account.balance);',
          output: 'undefined',
        },
        {
          type: 'paragraph',
          text: 'You work with the balance only through the functions that the outer function returns.',
        },
        {
          type: 'code',
          language: 'text',
          code: code(
            'Private variable',
            '    balance = 12000      (kept inside the closure)',
            '',
            'deposit()        adds money',
            'withdraw()       removes money',
            'checkBalance()   shows the balance'
          ),
          caption: 'Each returned function keeps access to the same balance variable.',
        },
        {
          type: 'paragraph',
          text: 'This pattern is useful for managing the state of an application, for making reusable functions and for limiting direct access to internal data.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Important',
          text: 'Closures protect data inside your code. But they do not replace real security controls in a real banking application.',
        },

        { type: 'heading', text: 'Closure versus an ordinary nested function' },
        { type: 'paragraph', text: 'Compare these two examples.' },
        { type: 'heading', text: 'A. Example A: Ordinary nested function' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function outerFunction() {',
            '',
            '    const message = "Hello JavaScript";',
            '',
            '    function innerFunction() {',
            '        console.log(message);',
            '    }',
            '',
            '    innerFunction();',
            '}',
            '',
            'outerFunction();'
          ),
          output: 'Hello JavaScript',
        },
        {
          type: 'paragraph',
          text: 'The inner function uses a variable of the outer function while the outer function is still running.',
        },
        { type: 'heading', text: 'B. Example B: Closure' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function outerFunction() {',
            '',
            '    const message = "Hello JavaScript";',
            '',
            '    return function innerFunction() {',
            '        console.log(message);',
            '    };',
            '}',
            '',
            'const myFunction = outerFunction();',
            '',
            'myFunction();'
          ),
          output: 'Hello JavaScript',
        },
        {
          type: 'paragraph',
          text: 'The inner function is returned and it runs after the outer function has finished. It still reaches `message`. This kept access is the important feature of a closure.',
        },
      ],
    },

    // ───────────────────────── PART 7 ─────────────────────────
    {
      id: 'applications',
      part: 'Part 7',
      title: 'Practical application and common mistakes',
      minutes: 15,
      blocks: [
        { type: 'heading', text: 'Practical application: Employee bonus tracker' },
        {
          type: 'paragraph',
          text: 'Now combine what you learned. Imagine you build an employee management application. Each employee needs a bonus tracker that remembers the total bonus.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function createBonusTracker(employeeName) {',
            '',
            '    let totalBonus = 0;',
            '',
            '    function addBonus(amount) {',
            '',
            '        totalBonus += amount;',
            '',
            '        return `${employeeName} has earned KSh ${totalBonus}`;',
            '    }',
            '',
            '    return addBonus;',
            '}'
          ),
        },
        { type: 'paragraph', text: 'Create two independent trackers and add bonuses:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const philipBonus = createBonusTracker("Philip");',
            'const danielBonus = createBonusTracker("Daniel");',
            '',
            'console.log(philipBonus(5000));',
            'console.log(philipBonus(3000));',
            '',
            'console.log(danielBonus(4000));'
          ),
          output:
            'Philip has earned KSh 5000\nPhilip has earned KSh 8000\nDaniel has earned KSh 4000',
          caption: 'Run this together with the createBonusTracker function above.',
        },
        { type: 'paragraph', text: 'Notice something important:' },
        {
          type: 'list',
          ordered: false,
          items: [
            'The tracker of Philip remembers his own bonus.',
            'The tracker of Daniel remembers his own bonus.',
            'Updating one does not change the other.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Each call to `createBonusTracker()` creates a separate closure with its own `totalBonus`. This pattern is useful when an application needs independent state for different users or records.',
        },

        { type: 'heading', text: 'Common mistakes to avoid' },
        {
          type: 'table',
          headers: ['Mistake', 'What to remember'],
          rows: [
            [
              'Using a function-scoped variable outside its function',
              'It causes a `ReferenceError`.',
            ],
            ['Thinking `let` and `const` work like `var`', 'They are block-scoped.'],
            [
              'Thinking an outer function can use inner variables',
              'Scope access works inward, not automatically outward.',
            ],
            [
              'Writing `return myFunction()` instead of `return myFunction`',
              'The first one runs the function.',
            ],
            [
              'Thinking closures copy variables',
              'Closures keep access to their lexical environment.',
            ],
            [
              'Thinking every nested function is a useful closure',
              'The important feature is kept access to the surrounding environment.',
            ],
          ],
        },

        { type: 'heading', text: 'Lesson summary: five concepts to remember' },
        {
          type: 'cards',
          items: [
            {
              title: 'Global scope',
              text: 'Variables that you declare in the outermost scope can be used from the inner scopes.',
            },
            {
              title: 'Function scope',
              text: 'Variables that you declare inside a function can be used inside that function and its nested scopes.',
            },
            {
              title: 'Block scope',
              text: '`let` and `const` stay inside the block where you declare them.',
            },
            {
              title: 'Lexical scope',
              text: 'JavaScript decides which variables you can use by where you wrote the functions.',
            },
            {
              title: 'Closures',
              text: 'A function can keep access to variables around it, even after the outer function finishes.',
            },
          ],
        },

        { type: 'heading', text: 'What comes next?' },
        {
          type: 'paragraph',
          text: 'Week 2, Day 2: Callbacks and Higher-Order Functions. We explore:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'What higher-order functions are.',
            'Passing functions as arguments.',
            'Returning functions from other functions.',
            'Understanding callbacks more deeply.',
            'Practical applications with employee records and array methods.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'The key connection',
          text: 'Closures help functions remember data. Higher-order functions let us pass functions around and build flexible programs.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 8',
    title: 'Practical assessment',
    minutes: 60,
    intro: [
      {
        type: 'paragraph',
        text: 'Now you prove what you learned. Write both programs from an empty file.',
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
        text: 'When your program works, send your code as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. Write your name, "Week 2 Day 1", the output that you got and the part you are not sure about. You get feedback on what to improve.',
      },
    ],
    exercises: [
      {
        id: 'w2d1-e1',
        number: 1,
        title: 'A function that makes a function',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'Write `createFeeCalculator(rate)`. It returns a function. The returned function takes an amount and returns `amount * rate`.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const vat = createFeeCalculator(0.16);',
              'const commission = createFeeCalculator(0.05);'
            ),
          },
          { type: 'paragraph', text: 'Tests:' },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`vat(1000)`', '160'],
              ['`commission(1000)`', '50'],
              ['`commission(2500)`', '125'],
              ['`[1000, 2500].map(vat)`', '[ 160, 400 ]'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Say which variable the returned function remembers. When did `createFeeCalculator` finish? Does `vat` still work after that?',
          },
        ],
        hints: [],
        solution: [],
      },
      {
        id: 'w2d1-e2',
        number: 2,
        title: 'The chama: private data with closures',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'The scenario is a chama, a savings group. The problem is about scope and closures.',
          },

          { type: 'heading', text: 'A. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Put `"use strict";` on line 1.',
              'Use no global variables for the chama data. All of it lives inside the closure.',
              'Use arrow functions or function declarations. Use `const` and `===`.',
              'Each function returns its result. It does not print.',
              'A function uses only its parameters and its own variables.',
              'Use named constants for repeated values.',
            ],
          },

          { type: 'heading', text: 'B. Part 1: the chama' },
          {
            type: 'paragraph',
            text: 'Write `createChama(groupName, groupTarget)`. It returns an object with five functions. The data stays private inside the closure.',
          },
          {
            type: 'table',
            headers: ['Function', 'Job'],
            rows: [
              [
                '`contribute(member, amount)`',
                'If the amount is 0 or less, return `Invalid amount` and change nothing. Otherwise save the record. Return `Wanjiku contributed 2000. Total: 2000` (use the real name, amount and total).',
              ],
              ['`getTotal()`', 'Returns the total saved.'],
              [
                '`getMemberTotal(member)`',
                'Returns the total of one member. Return 0 for an unknown member.',
              ],
              [
                '`getProgress()`',
                'Returns the total as a percentage of the target, as a text with 2 decimals.',
              ],
              ['`hasReachedTarget()`', 'Returns `true` if the total is at least the target.'],
            ],
          },
          { type: 'paragraph', text: 'Private data you need:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'A variable `totalSaved`.',
              'An array of contribution records. Each record has a member and an amount.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Use `filter` and `reduce` for `getMemberTotal`. Use no `for` loop.',
          },
          { type: 'paragraph', text: 'Make two chamas:' },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const umoja = createChama("Umoja Chama", 10000);',
              'const tumaini = createChama("Tumaini Chama", 5000);'
            ),
          },
          { type: 'paragraph', text: 'Make these calls, in this order:' },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`umoja.contribute("Wanjiku", 2000)`', 'Wanjiku contributed 2000. Total: 2000'],
              ['`umoja.contribute("Otieno", 3000)`', 'Otieno contributed 3000. Total: 5000'],
              ['`umoja.contribute("Wanjiku", 1500)`', 'Wanjiku contributed 1500. Total: 6500'],
              ['`umoja.contribute("Kamau", -500)`', 'Invalid amount'],
              ['`umoja.contribute("Kamau", 0)`', 'Invalid amount'],
              ['`tumaini.contribute("Achieng", 5000)`', 'Achieng contributed 5000. Total: 5000'],
            ],
          },
          { type: 'paragraph', text: 'Then check:' },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`umoja.getTotal()`', '6500'],
              ['`tumaini.getTotal()`', '5000'],
              ['`umoja.getMemberTotal("Wanjiku")`', '3500'],
              ['`umoja.getMemberTotal("Nobody")`', '0'],
              ['`umoja.getProgress()`', '"65.00"'],
              ['`umoja.hasReachedTarget()`', 'false'],
              ['`tumaini.hasReachedTarget()`', 'true'],
              ['`umoja.totalSaved`', 'undefined'],
            ],
          },
          {
            type: 'paragraph',
            text: 'The last line proves that the data is private. Say why it gives `undefined` and not an error.',
          },

          { type: 'heading', text: 'C. Part 2: checks' },
          {
            type: 'paragraph',
            text: 'Write each check with a label. Print `true` or `false`.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Check 1: the sum of `getMemberTotal` for Wanjiku, Otieno and Kamau equals `umoja.getTotal()`. These are two routes: the array and the `totalSaved` variable.',
              'Check 2: after you add contributions to `tumaini`, `umoja.getTotal()` is still 6500. This proves that the two closures are independent.',
              'Check 3: the two `Invalid amount` calls did not change `umoja.getTotal()`.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },
    ],
  },

  keyTakeaways: [
    'Scope decides where you can use a variable. The main types are global scope, function scope and block scope.',
    'A variable that you declare inside a function cannot be used outside it. If you try, you get a `ReferenceError`.',
    '`let` and `const` are block-scoped. `var` is function-scoped. Use `const` by default.',
    'Lexical scope means that JavaScript decides which variables a function can use by where you wrote the function.',
    'JavaScript searches for a variable through the scope chain: its own scope, then each outer scope, then the global scope.',
    'A closure is an inner function that keeps access to the variables of its outer function, even after the outer function finishes.',
    'Closures keep private data between function calls. Each call to the outer function makes a new closure with its own data.',
    '`return myFunction` returns the function. `return myFunction()` runs it and returns its result.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node chama.js`. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: Scope',
      url: 'https://developer.mozilla.org/en-US/docs/Glossary/Scope',
      description: 'A short definition of scope.',
    },
    {
      label: 'MDN: Closures',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures',
      description: 'The official guide to closures.',
    },
    {
      label: 'JavaScript.info: Variable scope and closure',
      url: 'https://javascript.info/closure',
      description: 'A clear, step by step explanation with examples.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%202%20Day%201%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 1, day: 5 },
  next: { week: 2, day: 2 },
}