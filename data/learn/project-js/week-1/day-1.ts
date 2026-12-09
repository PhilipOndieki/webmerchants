// Project JS, Week 1, Day 1: JavaScript Foundations

import type { LessonDay } from '@/types/learn'

export const week1Day1: LessonDay = {
  course: 'project-js',
  week: 1,
  day: 1,
  lessonNumber: 1,
  title: 'JavaScript Foundations',
  seoTitle: 'JavaScript Foundations: Variables, Data Types and Operators | Project JS Week 1 Day 1',
  description:
    'Learn what JavaScript is, how variables work, the difference between let, const and var, the seven primitive data types, and the core operators. Free lesson with practice exercises.',
  estimatedMinutes: 130,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to the first lesson of Project JavaScript.',
    },
    {
      type: 'paragraph',
      text: 'Today you build the foundation for everything that follows: React, Node.js, Express, APIs and full-stack applications.',
    },
    {
      type: 'paragraph',
      text: 'Think like an engineering student. Do not memorise syntax. Understand it.',
    },
    {
      type: 'callout',
      variant: 'rule',
      title: 'Our rule',
      text: 'Never accept a line of code without understanding what it does and why it exists.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'How Project JS works',
      text: 'The goal is simple. By Week 12, you solve programming problems on your own, with confidence, and without AI help. So type every example yourself. Do not copy and paste. Try every exercise before you open a hint. Open the solution last.',
    },
  ],

  objectives: [
    'Explain what JavaScript is and why developers use it.',
    'Understand variables and how information is stored.',
    'Distinguish between let, const and var.',
    'Identify the fundamental data types in JavaScript.',
    'Understand basic operators.',
    'Write and explain simple JavaScript programs on your own.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'introduction',
      part: 'Part 1',
      title: 'Introduction to JavaScript',
      minutes: 15,
      blocks: [
        { type: 'heading', text: '1. What is JavaScript?' },
        { type: 'paragraph', text: 'Start with a question.' },
        {
          type: 'paragraph',
          text: 'Imagine you use an online banking application. You enter your account details and click the Login button. What happens?',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'You enter your username and password.',
            'You click Login.',
            'The application processes your action.',
            'The application communicates with a server.',
            'You receive a response.',
            'The interface displays the correct result.',
          ],
        },
        {
          type: 'paragraph',
          text: 'JavaScript handles much of the interactive behaviour in this process.',
        },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Definition',
          text: 'JavaScript is a high-level, dynamically typed programming language used to implement logic and behaviour in software applications.',
        },
        { type: 'paragraph', text: 'Unpack that definition one part at a time.' },
        {
          type: 'cards',
          items: [
            {
              title: 'High-level',
              text: 'The syntax is designed to be readable by humans.',
            },
            {
              title: 'Dynamically typed',
              text: 'You do not have to declare the data type of a variable. JavaScript works out the type from the value.',
            },
            {
              title: 'Programming language',
              text: 'It lets you give instructions to a computer so it performs tasks.',
            },
          ],
        },

        { type: 'heading', text: '2. Where does JavaScript fit into web development?' },
        {
          type: 'paragraph',
          text: 'Three core technologies build a webpage. You must understand all three.',
        },
        {
          type: 'cards',
          items: [
            {
              title: 'HTML: Structure',
              text: 'Defines the content and structure of a webpage. Headings, buttons, forms, images and paragraphs.',
            },
            {
              title: 'CSS: Presentation',
              text: 'Controls how the webpage looks. Colours, spacing, layouts, fonts and animations.',
            },
            {
              title: 'JavaScript: Behaviour',
              text: 'Makes the webpage interactive. Calculations, button actions, validation and communication with APIs.',
            },
          ],
        },
        { type: 'paragraph', text: 'Look at a simple button.' },
        { type: 'code', language: 'html', code: '<button>Click me</button>' },
        {
          type: 'list',
          ordered: false,
          items: [
            'HTML creates the button.',
            'CSS makes it blue, makes it bigger and rounds the corners.',
            'JavaScript makes something happen when someone clicks it.',
          ],
        },
        { type: 'paragraph', text: 'For example:' },
        { type: 'code', language: 'javascript', code: 'console.log("The button was clicked!");' },
        {
          type: 'paragraph',
          text: 'This is the basic idea behind how the three technologies work together.',
        },

        { type: 'heading', text: '3. Is JavaScript only used in browsers?' },
        { type: 'paragraph', text: 'No. This matters for everything you learn later.' },
        { type: 'paragraph', text: 'JavaScript runs in several environments.' },
        {
          type: 'cards',
          items: [
            {
              title: 'Frontend development',
              text: 'JavaScript runs in the browser and powers interactive interfaces.',
            },
            {
              title: 'Backend development',
              text: 'Node.js lets JavaScript run outside the browser, including on servers.',
            },
            {
              title: 'Mobile development',
              text: 'Tools such as React Native use JavaScript to build mobile applications.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Why we invest in JavaScript',
          text: 'You use one language across many parts of a software application. Learn it once and you can work on the frontend, the backend and mobile.',
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'variables',
      part: 'Part 2',
      title: 'Understanding variables',
      minutes: 30,
      blocks: [
        {
          type: 'paragraph',
          text: 'This is one of the most important ideas in programming. You will meet variables in almost every application you build.',
        },

        { type: 'heading', text: '4. What is a variable?' },
        {
          type: 'paragraph',
          text: 'Imagine you build a student management application. You need to store:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            "A student's name.",
            'Their age.',
            'Their examination marks.',
            'Whether they passed or failed.',
          ],
        },
        { type: 'paragraph', text: 'Where does the program keep this information while it runs? In variables.' },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Definition',
          text: 'A variable is a named reference to a value that your program can use.',
        },
        { type: 'code', language: 'javascript', code: 'let studentName = "Philip";' },
        {
          type: 'paragraph',
          text: 'This code creates a variable called studentName and gives it the value "Philip". Think of a variable as a labelled container.',
        },
        {
          type: 'variable-box',
          name: 'studentName',
          value: '"Philip"',
          caption: 'The identifier on the left points to the stored string value on the right.',
        },
        {
          type: 'paragraph',
          text: 'The name studentName lets you use the value "Philip" anywhere else in your program.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'let studentName = "Philip";\n\nconsole.log(studentName);',
          output: 'Philip',
        },

        { type: 'heading', text: '5. Understanding the syntax' },
        { type: 'paragraph', text: 'Look at this statement part by part.' },
        { type: 'code', language: 'javascript', code: 'let studentName = "Philip";' },
        {
          type: 'table',
          headers: ['Component', 'Meaning'],
          rows: [
            ['let', 'Declares a variable'],
            ['studentName', 'The variable name'],
            ['=', 'The assignment operator'],
            ['"Philip"', 'The value you assign'],
            [';', 'The statement terminator'],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Important',
          text: '= in JavaScript means assignment. It does not mean mathematical equality. It tells JavaScript to put the value on the right into the variable on the left.',
        },

        { type: 'heading', text: '6. The three ways to declare variables' },
        {
          type: 'paragraph',
          text: 'JavaScript has three keywords to declare a variable: let, const and var. They are not interchangeable. Learn each one.',
        },

        { type: 'heading', text: 'A. let' },
        { type: 'paragraph', text: 'Use let when you expect to give the variable a new value later.' },
        {
          type: 'code',
          language: 'javascript',
          code: 'let age = 25;\n\nage = 26;\n\nconsole.log(age);',
          output: '26',
        },
        {
          type: 'paragraph',
          text: 'Why does this work? Because let allows reassignment. A bank balance is a good example. It changes with every transaction.',
        },

        { type: 'heading', text: 'B. const' },
        { type: 'paragraph', text: 'Use const when you do not plan to give the variable a new value.' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const country = "Kenya";\n\nconsole.log(country);',
          output: 'Kenya',
        },
        { type: 'paragraph', text: 'This works. Now look at this:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const country = "Kenya";\n\ncountry = "Uganda";',
          output: 'TypeError: Assignment to constant variable.',
        },
        { type: 'paragraph', text: 'This fails because you cannot reassign a const variable.' },
        {
          type: 'callout',
          variant: 'note',
          title: 'Advanced detail',
          text: 'const stops you from reassigning the variable. It does not stop you from changing the contents of an object stored in that variable.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'const student = {\n    name: "Philip"\n};\n\nstudent.name = "John";\n\nconsole.log(student.name);',
          output: 'John',
        },
        {
          type: 'paragraph',
          text: 'This works because you change a property of the object. You do not reassign the student variable.',
        },

        { type: 'heading', text: 'C. var' },
        { type: 'paragraph', text: 'var is the older way to declare variables.' },
        {
          type: 'code',
          language: 'javascript',
          code: 'var city = "Nairobi";\n\ncity = "Mombasa";\n\nconsole.log(city);',
          output: 'Mombasa',
        },
        {
          type: 'paragraph',
          text: 'Unlike let and const, var is function-scoped, not block-scoped. It also has different declaration and hoisting behaviour. We cover these topics later in the course.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Modern recommendation',
          text: 'Use const by default. Use let when you must reassign. Avoid var in new code unless you have a specific reason.',
        },

        { type: 'heading', text: '7. Compare the three' },
        {
          type: 'table',
          headers: ['Feature', 'var', 'let', 'const'],
          rows: [
            ['Reassignment', 'Yes', 'Yes', 'No'],
            ['Redeclaration in the same scope', 'Yes', 'No', 'No'],
            ['Block-scoped', 'No', 'Yes', 'Yes'],
            ['Modern recommendation', 'Avoid', 'Use when needed', 'Default choice'],
          ],
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'data-types',
      part: 'Part 3',
      title: 'JavaScript data types',
      minutes: 30,
      blocks: [
        {
          type: 'paragraph',
          text: 'You now understand variables. The next idea is just as important: not all information is the same type.',
        },
        { type: 'paragraph', text: 'Look at these values.' },
        { type: 'code', language: 'javascript', code: '"Philip"\n25\ntrue\nnull\nundefined' },
        {
          type: 'paragraph',
          text: 'Each value is a different kind of information. JavaScript must know the difference, because each type supports different operations.',
        },

        { type: 'heading', text: '8. The primitive data types' },
        { type: 'paragraph', text: 'JavaScript has seven primitive data types.' },
        {
          type: 'cards',
          items: [
            {
              title: '1. String',
              text: 'Represents text.',
              code: 'const name = "Philip";',
              result: 'typeof name  →  "string"',
            },
            {
              title: '2. Number',
              text: 'Represents numeric values, including whole numbers and decimals.',
              code: 'const age = 25;\nconst price = 99.50;',
              result: 'typeof age  →  "number"',
            },
            {
              title: '3. Boolean',
              text: 'Represents a true or false value.',
              code: 'const isStudent = true;\nconst isGraduated = false;',
              result: 'typeof isStudent  →  "boolean"',
            },
            {
              title: '4. Undefined',
              text: 'A variable that you declared but did not give a value.',
              code: 'let email;',
              result: 'typeof email  →  "undefined"',
            },
            {
              title: '5. Null',
              text: 'Represents an intentional absence of a value. You choose to say "nothing here".',
              code: 'const middleName = null;',
              result: 'typeof null  →  "object"  (a historical quirk in JavaScript)',
            },
            {
              title: '6. BigInt',
              text: 'Represents whole numbers larger than the safe range of the Number type.',
              code: 'const bigNumber = 12345678901234567890n;',
              result: 'typeof bigNumber  →  "bigint"',
            },
            {
              title: '7. Symbol',
              text: 'Creates unique identifiers. Developers often use them as object property keys.',
              code: 'const id = Symbol("id");',
              result: 'typeof id  →  "symbol"',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Null versus undefined',
          text: 'undefined means JavaScript has no value for the variable yet. null means you decided there is no value. They are different things.',
        },
        {
          type: 'paragraph',
          text: 'There is also one important non-primitive category: objects. Objects include ordinary objects, arrays and functions.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'const student = {\n    name: "Philip",\n    age: 25\n};',
          caption: 'An object with two properties.',
        },
        { type: 'paragraph', text: 'You study objects and arrays in depth on Day 4.' },

        { type: 'heading', text: '9. How do you identify a data type?' },
        { type: 'paragraph', text: 'JavaScript has an operator called typeof.' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const name = "Philip";\nconst age = 25;\nconst isStudent = true;\n\nconsole.log(typeof name);\nconsole.log(typeof age);\nconsole.log(typeof isStudent);',
          output: 'string\nnumber\nboolean',
        },
        {
          type: 'paragraph',
          text: 'typeof is very useful when you debug a program. It tells you what kind of data you really have.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'operators',
      part: 'Part 4',
      title: 'Operators',
      minutes: 20,
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Take a 10 minute break',
          text: 'Stand up. Drink some water. Come back fresh. Your brain stores new ideas better after a short rest.',
        },
        {
          type: 'paragraph',
          text: 'Operators are symbols that tell JavaScript to perform an operation on values. There are several categories. Start with three important ones.',
        },

        { type: 'heading', text: '10. Arithmetic operators' },
        { type: 'paragraph', text: 'These perform mathematical calculations.' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const a = 10;\nconst b = 5;\n\nconsole.log(a + b); // 15\nconsole.log(a - b); // 5\nconsole.log(a * b); // 50\nconsole.log(a / b); // 2\nconsole.log(a % b); // 0',
        },
        {
          type: 'table',
          headers: ['Operator', 'Meaning'],
          rows: [
            ['+', 'Addition'],
            ['-', 'Subtraction'],
            ['*', 'Multiplication'],
            ['/', 'Division'],
            ['%', 'Remainder (modulus)'],
            ['**', 'Exponentiation'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Example',
          text: '10 % 3 gives 1. The number 3 goes into 10 three times. That leaves a remainder of 1.',
        },

        { type: 'heading', text: '11. Comparison operators' },
        { type: 'paragraph', text: 'These compare two values and return a Boolean: true or false.' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const age = 25;\n\nconsole.log(age > 18);   // true\nconsole.log(age < 18);   // false\nconsole.log(age >= 25);  // true\nconsole.log(age === 25); // true\nconsole.log(age !== 20); // true',
        },
        { type: 'paragraph', text: 'Pay close attention to these three:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '= assigns a value.',
            '== compares values with type conversion.',
            '=== compares values without type conversion. This is called strict equality.',
          ],
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'console.log(5 == "5");  // true\nconsole.log(5 === "5"); // false',
        },
        {
          type: 'paragraph',
          text: 'Why do the results differ? The first comparison lets JavaScript convert the types before it compares. The second checks both the value and the type.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Recommendation',
          text: 'Prefer === and !== in everyday JavaScript.',
        },

        { type: 'heading', text: '12. Logical operators' },
        { type: 'paragraph', text: 'These combine conditions.' },
        {
          type: 'table',
          headers: ['Operator', 'Meaning'],
          rows: [
            ['&&', 'AND'],
            ['||', 'OR'],
            ['!', 'NOT'],
          ],
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'const age = 25;\nconst hasID = true;\n\nconsole.log(age >= 18 && hasID);',
          output: 'true',
        },
        {
          type: 'paragraph',
          text: 'With AND, both conditions must be true. Then the whole expression is true. You will use this in login systems, form validation and business rules.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 5',
    title: 'Your practical assessment',
    minutes: 25,
    intro: [
      {
        type: 'paragraph',
        text: 'Now you move from learning to proving that you understand.',
      },
      {
        type: 'paragraph',
        text: 'Do not copy code. Attempt each question alone. Use your notes on the first attempt. Close your notes for the second attempt.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'The method',
        text: 'Predict first. Run the code second. If your prediction was wrong, find out why. That gap between what you expected and what happened is where you learn.',
      },
    ],
    exercises: [
      {
        id: 'w1d1-e1',
        number: 1,
        title: 'Predict the output',
        type: 'predict-output',
        prompt: [
          { type: 'paragraph', text: 'What will this program display?' },
          {
            type: 'code',
            language: 'javascript',
            code: 'const firstName = "Philip";\nlet age = 25;\n\nage = 26;\n\nconsole.log(firstName);\nconsole.log(age);\nconsole.log(typeof firstName);\nconsole.log(typeof age);',
          },
        ],
        hints: [
          'Read the program from top to bottom, one line at a time.',
          'The line age = 26 changes the value. What is age after that line?',
          'typeof gives you the name of the type as text.',
        ],
        solution: [
          {
            type: 'code',
            language: 'text',
            code: 'Philip\n26\nstring\nnumber',
          },
          {
            type: 'paragraph',
            text: 'age starts as 25. The program then reassigns it to 26. This is allowed because age uses let. The program prints the new value. typeof firstName is "string". typeof age is "number".',
          },
        ],
      },
      {
        id: 'w1d1-e2',
        number: 2,
        title: 'Identify the data types',
        type: 'identify',
        prompt: [
          { type: 'paragraph', text: 'Identify the data type of each value.' },
          {
            type: 'code',
            language: 'javascript',
            code: 'const country = "Kenya";\nconst population = 50000000;\nconst isDeveloped = false;\nconst email = undefined;\nconst phoneNumber = null;',
          },
        ],
        hints: [
          'Text in quotes is one type. Numbers without quotes are another.',
          'true and false are a special type with only two possible values.',
          'Think about the difference between "no value yet" and "no value on purpose".',
        ],
        solution: [
          {
            type: 'table',
            headers: ['Variable', 'Data type'],
            rows: [
              ['country', 'String'],
              ['population', 'Number'],
              ['isDeveloped', 'Boolean'],
              ['email', 'Undefined'],
              ['phoneNumber', 'Null'],
            ],
          },
          {
            type: 'callout',
            variant: 'note',
            text: 'If you run typeof phoneNumber, JavaScript prints "object". This is a known quirk. The real type is Null.',
          },
        ],
      },
      {
        id: 'w1d1-e3',
        number: 3,
        title: 'Find the error',
        type: 'fix-bug',
        prompt: [
          { type: 'paragraph', text: 'Look at this program.' },
          {
            type: 'code',
            language: 'javascript',
            code: 'const salary = 50000;\n\nsalary = 60000;\n\nconsole.log(salary);',
          },
          { type: 'paragraph', text: 'Explain:' },
          {
            type: 'list',
            ordered: true,
            items: ['What is wrong?', 'Why does the error occur?', 'How do you correct it?'],
          },
        ],
        hints: [
          'Look at the keyword on the first line.',
          'Which keyword allows you to give a variable a new value later?',
        ],
        solution: [
          {
            type: 'list',
            ordered: true,
            items: [
              'The program tries to reassign a variable that uses const.',
              'A const variable cannot be reassigned. JavaScript throws "TypeError: Assignment to constant variable."',
              'Change const to let, because the salary needs to change.',
            ],
          },
          {
            type: 'code',
            language: 'javascript',
            code: 'let salary = 50000;\n\nsalary = 60000;\n\nconsole.log(salary);',
            output: '60000',
          },
        ],
      },
      {
        id: 'w1d1-e4',
        number: 4,
        title: 'Write your first small program',
        type: 'write-code',
        prompt: [
          { type: 'paragraph', text: 'Create three variables:' },
          {
            type: 'list',
            ordered: false,
            items: ['studentName', 'studentAge', 'isEnrolled'],
          },
          {
            type: 'paragraph',
            text: 'Give each one a suitable value. Print all three with console.log().',
          },
        ],
        hints: [
          'What type of value suits a name? An age? A yes or no answer?',
          'Will any of these values change? Choose const or let to match your answer.',
          'You need three console.log() lines, one for each variable.',
        ],
        solution: [
          {
            type: 'code',
            language: 'javascript',
            code: 'const studentName = "Amina";\nlet studentAge = 22;\nconst isEnrolled = true;\n\nconsole.log(studentName);\nconsole.log(studentAge);\nconsole.log(isEnrolled);',
            output: 'Amina\n22\ntrue',
          },
          {
            type: 'paragraph',
            text: 'Your values can differ. What matters: a string for the name, a number for the age and a boolean for the enrolment status. The age uses let because a student gets older.',
          },
        ],
      },
      {
        id: 'w1d1-e5',
        number: 5,
        title: 'Build a coffee shop order calculator',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'This exercise combines everything from today: variables, data types and operators. Build a small program for a coffee shop.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Create pricePerCup with the value 4. The price does not change, so choose the correct keyword.',
              'Create cups with the value 3. The number of cups will change.',
              'Create total. Calculate it as pricePerCup multiplied by cups.',
              'The customer adds 2 more cups. Update cups. Then calculate total again.',
              'Create isMember with the value true.',
              'Create qualifiesForFreeDelivery. It is true only when total is 20 or more AND the customer is a member.',
              'Print total, qualifiesForFreeDelivery, typeof total and typeof qualifiesForFreeDelivery.',
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Bonus challenge',
            text: 'The shop packs cups in boxes of 4. Use the % operator to print how many cups are left over after you fill as many boxes as possible.',
          },
        ],
        hints: [
          'Use const for pricePerCup and isMember. Use let for cups and total.',
          'A variable does not update by itself. After you change cups, you must write the total calculation again.',
          'For the delivery rule, join two comparisons with the && operator.',
          'For the bonus, ask: what is the remainder of cups divided by 4?',
        ],
        solution: [
          {
            type: 'code',
            language: 'javascript',
            code: 'const pricePerCup = 4;\nlet cups = 3;\nlet total = pricePerCup * cups;\n\ncups = cups + 2;\ntotal = pricePerCup * cups;\n\nconst isMember = true;\nconst qualifiesForFreeDelivery = total >= 20 && isMember;\n\nconsole.log(total);\nconsole.log(qualifiesForFreeDelivery);\nconsole.log(typeof total);\nconsole.log(typeof qualifiesForFreeDelivery);\n\n// Bonus\nconsole.log(cups % 4);',
            output: '20\ntrue\nnumber\nboolean\n1',
          },
          {
            type: 'paragraph',
            text: 'Walk through it. After the update, cups is 5 and total is 20. The first condition, 20 >= 20, is true. The second, isMember, is true. So AND gives true. For the bonus, 5 % 4 is 1. One cup is left over.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Common mistake',
            text: 'If you forget to calculate total again, it stays 12. Then qualifiesForFreeDelivery is false. A variable keeps the value you gave it. It does not follow the other variables automatically.',
          },
        ],
      },
    ],
  },

  keyTakeaways: [
    'JavaScript is a high-level, dynamically typed language that adds behaviour to software. It runs in browsers, on servers and in mobile apps.',
    'A variable is a named reference to a value.',
    '= assigns. === compares without type conversion. Prefer === and !==.',
    'Use const by default. Use let when you must reassign. Avoid var in new code.',
    'JavaScript has seven primitive types: string, number, boolean, undefined, null, bigint and symbol.',
    'typeof tells you the type of a value. Remember the null quirk.',
    'Arithmetic, comparison and logical operators let you calculate, compare and combine conditions.',
  ],

  toolsNote:
    'Use Visual Studio Code as your code editor and Node.js to run JavaScript on your own computer. You can also experiment in your browser developer console.',

  resources: [
    {
      label: 'MDN JavaScript Guide',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
      description: 'The official reference for JavaScript. Bookmark it.',
    },
    {
      label: 'Download Node.js',
      url: 'https://nodejs.org/en/download',
      description: 'Run JavaScript on your computer, outside the browser.',
    },
    {
      label: 'Visual Studio Code',
      url: 'https://code.visualstudio.com/',
      description: 'A free code editor used by millions of developers.',
    },
  ],

  prev: null,
  next: { week: 1, day: 2 },
}