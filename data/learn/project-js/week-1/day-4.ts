// Project JS, Week 1, Day 4: JavaScript Objects and Arrays

import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week1Day4: LessonDay = {
  course: 'project-js',
  week: 1,
  day: 4,
  lessonNumber: 4,
  title: 'JavaScript Objects and Arrays',
  seoTitle: 'JavaScript Objects and Arrays Explained: map, filter, reduce | Project JS Week 1 Day 4',
  description:
    'Learn how to store, access, change and process data with JavaScript objects and arrays. Covers push, pop, forEach, map, filter, find and reduce with real employee data examples. Free lesson.',
  estimatedMinutes: 155,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Day 4 of Project JavaScript.',
    },
    {
      type: 'paragraph',
      text: 'Today is important. Objects and arrays appear in almost every JavaScript application. You use them in React, Node.js, Express and MongoDB.',
    },
    {
      type: 'paragraph',
      text: 'By the end of today, you can store, access, change and process collections of data.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter. You are now close to the point where you write real programs on your own.',
    },
  ],

  objectives: [
    'Explain the difference between an object and an array.',
    'Create an object and read its properties with dot notation and bracket notation.',
    'Change, add and delete object properties.',
    'Write an object method and explain what `this` means in it.',
    'Create an array, read items by index and use `length`.',
    'Add and remove items with `push()`, `pop()`, `unshift()` and `shift()`.',
    'Process data with `forEach()`, `map()`, `filter()`, `find()` and `reduce()`.',
    'Work with an array of objects.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'intro-objects-arrays',
      part: 'Part 1',
      title: 'Introduction to objects and arrays',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'Until now you stored single values in variables. For example:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employeeName = "Philip";',
            'const employeeAge = 26;',
            'const employeeSalary = 60000;',
            'const isFullTime = true;'
          ),
        },
        {
          type: 'paragraph',
          text: 'This works well. But imagine you must manage 500 employees. You would need thousands of separate variables. That is very hard to manage.',
        },
        {
          type: 'paragraph',
          text: 'JavaScript gives you two important data structures to solve this problem:',
        },
        {
          type: 'list',
          ordered: false,
          items: ['Objects', 'Arrays'],
        },
        {
          type: 'callout',
          variant: 'definition',
          title: 'The simple difference',
          text: 'An object stores related information about one thing. An array stores an ordered collection of values.',
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'objects',
      part: 'Part 2',
      title: 'JavaScript objects',
      minutes: 25,
      blocks: [
        { type: 'heading', text: '2.1 What is an object?' },
        {
          type: 'paragraph',
          text: 'An object is a group of related data stored as key-value pairs. Think about an employee:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    age: 26,',
            '    salary: 60000,',
            '    isFullTime: true',
            '};'
          ),
        },
        { type: 'paragraph', text: 'Break it into parts. The object is named `employee`:' },
        {
          type: 'table',
          headers: ['Key', 'Value'],
          rows: [
            ['`name`', '`"Philip"`'],
            ['`age`', '`26`'],
            ['`salary`', '`60000`'],
            ['`isFullTime`', '`true`'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Each key identifies a value that belongs to the `employee` object. Look at a smaller example:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code('const employee = {', '    name: "Philip",', '    age: 26', '};'),
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`employee` is the variable.',
            '`{}` creates the object.',
            '`name` and `age` are keys. They are also called property names.',
            '`"Philip"` and `26` are their values.',
            'The colon `:` separates a key from its value.',
            'The comma `,` separates the properties.',
          ],
        },

        { type: 'heading', text: '2.2 Accessing object properties' },
        { type: 'paragraph', text: 'There are two main ways to read a value from an object.' },
        { type: 'heading', text: 'A. Dot notation' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    age: 26,',
            '    salary: 60000',
            '};',
            '',
            'console.log(employee.name);',
            'console.log(employee.age);'
          ),
          output: 'Philip\n26',
        },
        { type: 'paragraph', text: 'The pattern is `objectName.propertyName`.' },
        { type: 'heading', text: 'B. Bracket notation' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    age: 26,',
            '    salary: 60000',
            '};',
            '',
            'console.log(employee["name"]);',
            'console.log(employee["age"]);'
          ),
          output: 'Philip\n26',
        },
        {
          type: 'paragraph',
          text: 'Both ways work. But bracket notation is very useful when the property name is stored in a variable:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    age: 26,',
            '    salary: 60000',
            '};',
            '',
            'const propertyName = "salary";',
            '',
            'console.log(employee[propertyName]);'
          ),
          output: '60000',
        },
        { type: 'paragraph', text: 'This reads the `salary` property.' },

        { type: 'heading', text: '2.3 Changing object properties' },
        { type: 'paragraph', text: 'You can change an existing property:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    salary: 60000',
            '};',
            '',
            'employee.salary = 75000;',
            '',
            'console.log(employee.salary);'
          ),
          output: '75000',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Important',
          text: 'We declared `employee` with `const`, and we still changed its salary. Why? `const` stops you from assigning a completely different object to the variable. It does not stop you from changing the properties inside the object.',
        },
        { type: 'paragraph', text: 'You can also add a property and delete a property:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    salary: 60000',
            '};',
            '',
            'employee.department = "IT";',
            'console.log(employee);',
            '',
            'delete employee.salary;',
            'console.log(employee);'
          ),
          output:
            "{ name: 'Philip', salary: 60000, department: 'IT' }\n{ name: 'Philip', department: 'IT' }",
        },

        { type: 'heading', text: '2.4 Objects can contain functions' },
        {
          type: 'paragraph',
          text: 'An object can also hold a function. A function inside an object is called a method.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    salary: 60000,',
            '',
            '    introduce: function() {',
            '        return `My name is ${this.name}`;',
            '    }',
            '};',
            '',
            'console.log(employee.introduce());'
          ),
          output: 'My name is Philip',
        },
        {
          type: 'paragraph',
          text: 'What does `this` mean here? When you call the method as `employee.introduce()`, `this` is the object that owns the method. So `this.name` means `employee.name`.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Why it matters',
          text: 'This is a foundation for understanding how JavaScript objects work. You meet `this` again many times.',
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'arrays',
      part: 'Part 3',
      title: 'JavaScript arrays',
      minutes: 20,
      blocks: [
        { type: 'heading', text: '3.1 What is an array?' },
        {
          type: 'paragraph',
          text: 'An array is an ordered collection of values in one variable.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    "Philip",',
            '    "Daniel",',
            '    "Mary",',
            '    "John"',
            '];'
          ),
        },
        {
          type: 'paragraph',
          text: 'We do not make four variables. We store all four names in one array. An array uses square brackets `[]`. Each value has an index, which is its position. The index starts at zero:',
        },
        {
          type: 'table',
          headers: ['Index', 'Value'],
          rows: [
            ['0', 'Philip'],
            ['1', 'Daniel'],
            ['2', 'Mary'],
            ['3', 'John'],
          ],
        },

        { type: 'heading', text: '3.2 Array indexes' },
        {
          type: 'paragraph',
          text: 'JavaScript arrays start to count from zero, not from one.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary", "John"];',
            '',
            'console.log(employees[0]);',
            'console.log(employees[1]);',
            'console.log(employees[2]);',
            'console.log(employees[3]);'
          ),
          output: 'Philip\nDaniel\nMary\nJohn',
        },
        { type: 'paragraph', text: 'What if you ask for an index that does not exist?' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary", "John"];',
            '',
            'console.log(employees[4]);'
          ),
          output: 'undefined',
        },
        {
          type: 'paragraph',
          text: 'You get `undefined` because there is no item at index 4.',
        },

        { type: 'heading', text: '3.3 Array length' },
        {
          type: 'paragraph',
          text: 'The `.length` property tells you how many items an array has.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary", "John"];',
            '',
            'console.log(employees.length);'
          ),
          output: '4',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Remember the difference',
          text: 'The index tells you the position of one item. The length tells you the total number of items. The last index is always `length - 1`.',
        },

        { type: 'heading', text: '3.4 Adding and removing items' },
        {
          type: 'paragraph',
          text: 'JavaScript has built-in array methods for this. Learn four of them.',
        },
        { type: 'heading', text: 'A. push() adds an item at the end' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel"];',
            '',
            'employees.push("Mary");',
            '',
            'console.log(employees);'
          ),
          output: "[ 'Philip', 'Daniel', 'Mary' ]",
        },
        { type: 'heading', text: 'B. pop() removes the last item' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary"];',
            '',
            'employees.pop();',
            '',
            'console.log(employees);'
          ),
          output: "[ 'Philip', 'Daniel' ]",
        },
        { type: 'heading', text: 'C. unshift() adds an item at the start' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel"];',
            '',
            'employees.unshift("John");',
            '',
            'console.log(employees);'
          ),
          output: "[ 'John', 'Philip', 'Daniel' ]",
        },
        { type: 'heading', text: 'D. shift() removes the first item' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["John", "Philip", "Daniel"];',
            '',
            'employees.shift();',
            '',
            'console.log(employees);'
          ),
          output: "[ 'Philip', 'Daniel' ]",
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Important',
          text: 'These four methods change the original array.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'array-methods',
      part: 'Part 4',
      title: 'Important array methods',
      minutes: 20,
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Take a 10 minute break',
          text: 'Stand up. Drink water. Look away from the screen. Then come back. The next part is one of the most important parts of today.',
        },
        {
          type: 'paragraph',
          text: 'You use these methods often in professional JavaScript work.',
        },

        { type: 'heading', text: '4.1 forEach()' },
        { type: 'paragraph', text: 'Use `forEach()` to do an action for every item in an array.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = ["Philip", "Daniel", "Mary"];',
            '',
            'employees.forEach(function(employee) {',
            '    console.log(employee);',
            '});'
          ),
          output: 'Philip\nDaniel\nMary',
        },
        {
          type: 'paragraph',
          text: 'Think of `forEach()` as the instruction: "Go through every employee and do this action."',
        },

        { type: 'heading', text: '4.2 map()' },
        {
          type: 'paragraph',
          text: 'Use `map()` to make a new array by changing each item.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 40000, 50000];',
            '',
            'const increasedSalaries = salaries.map(function(salary) {',
            '    return salary + 5000;',
            '});',
            '',
            'console.log(increasedSalaries);'
          ),
          output: '[ 35000, 45000, 55000 ]',
        },
        {
          type: 'paragraph',
          text: '`map()` returns a new array. The original array does not change.',
        },

        { type: 'heading', text: '4.3 filter()' },
        {
          type: 'paragraph',
          text: 'Use `filter()` to select the items that pass a condition.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 40000, 50000, 60000];',
            '',
            'const highSalaries = salaries.filter(function(salary) {',
            '    return salary >= 50000;',
            '});',
            '',
            'console.log(highSalaries);'
          ),
          output: '[ 50000, 60000 ]',
        },
        {
          type: 'paragraph',
          text: 'Think of `filter()` as the question: "Which values meet my condition?"',
        },

        { type: 'heading', text: '4.4 find()' },
        {
          type: 'paragraph',
          text: 'Use `find()` to get the first item that passes a condition.',
        },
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
            'const employee = employees.find(function(person) {',
            '    return person.name === "Mary";',
            '});',
            '',
            'console.log(employee);'
          ),
          output: "{ name: 'Mary', salary: 70000 }",
        },
        {
          type: 'paragraph',
          text: '`filter()` returns an array of all the matching items. `find()` returns only the first matching item.',
        },

        { type: 'heading', text: '4.5 reduce()' },
        {
          type: 'paragraph',
          text: 'Use `reduce()` to combine all the items of an array into one result. For example, add all the salaries:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 40000, 50000];',
            '',
            'const totalSalary = salaries.reduce(function(total, salary) {',
            '    return total + salary;',
            '}, 0);',
            '',
            'console.log(totalSalary);'
          ),
          output: '120000',
        },
        { type: 'paragraph', text: 'How does it work?' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`total` holds the running result.',
            '`salary` is the current item of the array.',
            '`0` is the starting value of `total`.',
            'Each round adds the current salary to the running total.',
          ],
        },
        { type: 'paragraph', text: 'See it step by step:' },
        {
          type: 'table',
          headers: ['Step', 'Calculation', 'Total'],
          rows: [
            ['Start', 'Starting value', '0'],
            ['1', '0 + 30,000', '30,000'],
            ['2', '30,000 + 40,000', '70,000'],
            ['3', '70,000 + 50,000', '120,000'],
          ],
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'combining',
      part: 'Part 5',
      title: 'Combining objects and arrays',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'Now you meet something that you see all the time in real applications. An array can hold many objects. Imagine an employee management system:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    {',
            '        id: 1,',
            '        name: "Philip",',
            '        department: "IT",',
            '        salary: 60000',
            '    },',
            '    {',
            '        id: 2,',
            '        name: "Daniel",',
            '        department: "Finance",',
            '        salary: 45000',
            '    },',
            '    {',
            '        id: 3,',
            '        name: "Mary",',
            '        department: "IT",',
            '        salary: 70000',
            '    }',
            '];'
          ),
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`employees` is an array.',
            'Each employee is an object.',
            'Each object holds the properties of one employee.',
          ],
        },
        { type: 'paragraph', text: 'Read one piece of information. Use the same `employees` array:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'console.log(employees[0].name);',
          output: 'Philip',
        },
        { type: 'paragraph', text: 'Read the expression `employees[0].name` from left to right:' },
        {
          type: 'list',
          ordered: true,
          items: [
            '`employees` is the array.',
            '`[0]` selects the first object.',
            '`.name` reads the `name` property of that object.',
          ],
        },
        { type: 'paragraph', text: 'Find all the IT employees:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const itEmployees = employees.filter(function(employee) {',
            '    return employee.department === "IT";',
            '});',
            '',
            'console.log(itEmployees);'
          ),
          output: code(
            '[',
            "  { id: 1, name: 'Philip', department: 'IT', salary: 60000 },",
            "  { id: 3, name: 'Mary', department: 'IT', salary: 70000 }",
            ']'
          ),
        },
        { type: 'paragraph', text: 'Calculate the total of all the salaries:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const totalSalaries = employees.reduce(function(total, employee) {',
            '    return total + employee.salary;',
            '}, 0);',
            '',
            'console.log(totalSalaries);'
          ),
          output: '175000',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Real work',
          text: 'This is exactly the kind of data processing you do when you build backend APIs and React applications.',
        },
      ],
    },

    // ───────────────────────── PART 6 ─────────────────────────
    {
      id: 'key-concepts',
      part: 'Part 6',
      title: 'Important concepts to remember',
      minutes: 15,
      blocks: [
        { type: 'heading', text: 'Objects versus arrays' },
        {
          type: 'table',
          headers: ['Feature', 'Object', 'Array'],
          rows: [
            ['Syntax', '`{}`', '`[]`'],
            ['Stores', 'Key-value pairs', 'Ordered items'],
            ['Access', 'Property name', 'Index'],
            ['Example', '`employee.name`', '`employees[0]`'],
            ['Typical use', 'One employee', 'Many employees'],
          ],
        },
        { type: 'heading', text: 'Array methods summary' },
        {
          type: 'table',
          headers: ['Method', 'Purpose'],
          rows: [
            ['`push()`', 'Adds an item to the end.'],
            ['`pop()`', 'Removes an item from the end.'],
            ['`shift()`', 'Removes an item from the start.'],
            ['`unshift()`', 'Adds an item to the start.'],
            ['`forEach()`', 'Does an action for each item.'],
            ['`map()`', 'Changes each item and returns a new array.'],
            ['`filter()`', 'Returns the matching items in a new array.'],
            ['`find()`', 'Returns the first matching item.'],
            ['`reduce()`', 'Combines all items into one result.'],
          ],
        },
      ],
    },
  ],

  practice: {
    part: 'Part 7',
    title: 'Knowledge check and practical assessment',
    minutes: 45,
    intro: [
      {
        type: 'paragraph',
        text: 'Before the practical assessment, make sure you can explain the main ideas of today. Start with the knowledge check below.',
      },
      {
        type: 'paragraph',
        text: 'The practical assessment is an Employee Management System. You use arrays of objects, functions, conditional logic and array methods together. It is more challenging than your earlier exercises. Read the whole lesson first. Then try the assessment on your own.',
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
        text: 'When your program works, send your code as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. Write your name, "Week 1 Day 4", the output that you got and the part you are not sure about. You get feedback on what to improve.',
      },
    ],
    exercises: [
      {
        id: 'w1d4-e1',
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
              'What is the difference between an object and an array?',
              'What is the difference between `employees[0]` and `employees[1]`?',
              'What is the difference between `map()` and `filter()`?',
              'Why does `reduce()` need a starting value in our example?',
              'What does `employees[0].name` mean?',
              'Why can we change the properties of an object when we declared it with `const`?',
            ],
          },
        ],
        hints: [
          'Think about what each one stores and how you read from it. One uses names. The other uses positions.',
          'For `map()` and `filter()`, compare how many items you get back and what happens to each item.',
        ],
        solution: [],
      },
      {
        id: 'w1d4-e2',
        number: 2,
        title: 'Practical scenario: property unit register',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'You manage a small block of flats. Each unit is an object. All units are stored in one array.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Allowed tools',
            text: 'Use only: objects, arrays, `push`, `pop`, `.length`, loops, `if` and functions. Do not use `map`, `filter`, `reduce` or `forEach`. You have not covered them. Do not use arrow functions. They come tomorrow.',
          },

          { type: 'heading', text: 'A. Stage 1: build the data' },
          {
            type: 'paragraph',
            text: 'Create these five units as objects. Store them in an array named `units`.',
          },
          {
            type: 'table',
            headers: ['unitNumber', 'floor', 'rent', 'paid', 'tenant'],
            rows: [
              ['A1', '1', '18000', '18000', 'name: Wanjiku, phone: 0700 000 001'],
              ['A2', '1', '22000', '15000', 'name: Otieno, phone: 0700 000 002'],
              ['B1', '2', '25000', '25000', 'name: Kamau, phone: 0700 000 003'],
              ['B2', '2', '24000', '0', 'null (vacant)'],
              ['B3', '2', '20000', '5000', 'name: Achieng, phone: 0700 000 004'],
            ],
          },
          {
            type: 'paragraph',
            text: 'The tenant is a nested object: `{ name: "...", phone: "..." }`. For a vacant unit, use `null`.',
          },
          { type: 'paragraph', text: 'Print these three values:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'The number of units.',
              'The tenant name of the first unit.',
              'The unit number of the last unit. Do not hardcode the index. Use `.length`.',
            ],
          },

          { type: 'heading', text: 'B. Stage 2: change the data' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Add a new unit with `push`: C1, floor 3, rent 26000, paid 0, tenant Mwangi, phone 0700 000 005.',
              'Otieno pays 2000 more. Update his unit with `+=`.',
              'Print the new array length and the new paid value of A2.',
            ],
          },
          { type: 'paragraph', text: 'Tests:' },
          {
            type: 'table',
            headers: ['Check', 'Expected'],
            rows: [
              ['`units.length`', '6'],
              ['`units[1].paid`', '17000'],
              ['`units[5].unitNumber`', '"C1"'],
              ['`units[3].tenant`', 'null'],
            ],
          },

          { type: 'heading', text: 'C. Stage 3: write four functions' },
          { type: 'paragraph', text: 'Each function takes a unit object as its argument.' },
          {
            type: 'list',
            ordered: true,
            items: [
              '`getBalance(unit)` returns rent minus paid.',
              '`isOccupied(unit)` returns `true` or `false`.',
              '`getTenantName(unit)` returns the tenant name, or the text `Vacant`.',
              '`formatUnitLine(unit)` returns one text line. Use the three functions above inside it.',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Trap',
            text: '`units[3].tenant.name` stops your program with an error, because `tenant` is `null`. Your function must check first.',
          },
          { type: 'paragraph', text: 'Tests:' },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`getBalance(units[1])`', '5000'],
              ['`getBalance(units[0])`', '0'],
              ['`isOccupied(units[3])`', 'false'],
              ['`isOccupied(units[0])`', 'true'],
              ['`getTenantName(units[0])`', '"Wanjiku"'],
              ['`getTenantName(units[3])`', '"Vacant"'],
            ],
          },

          { type: 'heading', text: 'D. Stage 4: print the register' },
          {
            type: 'paragraph',
            text: 'Use a `for` loop over `units`. Print one line per unit in this format:',
          },
          {
            type: 'code',
            language: 'text',
            code: code(
              'A2 | Floor 1 | Otieno | Rent: 22000 | Paid: 17000 | Balance: 5000',
              'B2 | Floor 2 | Vacant | Rent: 24000 | Paid: 0 | Balance: -'
            ),
          },
          {
            type: 'paragraph',
            text: 'A vacant unit shows `-` for the balance.',
          },

          { type: 'heading', text: 'E. Stage 5: print the summary' },
          {
            type: 'callout',
            variant: 'rule',
            title: 'Rule',
            text: 'A vacant unit does not count in rent, paid or arrears. Only occupied units count.',
          },
          { type: 'paragraph', text: 'After the loop, print:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Number of occupied units.',
              'Number of vacant units.',
              'Expected rent from occupied units.',
              'Total paid.',
              'Total arrears.',
              'Collection rate as a percentage with 2 decimals (total paid divided by expected rent).',
              'The unit with the highest arrears: unit number, tenant name and amount.',
              'An array named `arrearsList` with the unit numbers that have a balance above 0. Build it with `push`. Print the array and its length.',
            ],
          },
          {
            type: 'paragraph',
            text: 'No expected values are given for the summary. Work them out by hand from the table first. Then compare them with your output.',
          },
          {
            type: 'callout',
            variant: 'tip',
            title: 'Self-check',
            text: 'Expected rent minus total paid must equal total arrears.',
          },

          { type: 'heading', text: 'F. Stage 6: predict the output' },
          { type: 'paragraph', text: 'Answer these before you run them. Say why.' },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const unit = { number: "A1", rent: 18000, tenant: { name: "Wanjiku" } };',
              'const copy = unit;',
              'copy.rent = 20000;',
              'console.log(unit.rent);'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const nums = [10, 20, 30];',
              'console.log(nums[3]);',
              'console.log(nums.length);',
              'console.log(nums[nums.length - 1]);'
            ),
          },
          {
            type: 'paragraph',
            text: 'Last question: `unit` above is declared with `const`. Can you change `unit.rent`? Can you write `unit = {}`? Say why.',
          },

          { type: 'heading', text: 'G. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Use `const` for values that never change.',
              'Use `===`, not `==`.',
              'Use named constants for repeated values.',
              'Parameter names must not match a constant or a global variable.',
              'Each function has one job and uses `return`.',
              'Print the summary once, after the loop.',
              'Match the output format exactly.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },
      {
        id: 'w1d4-e3',
        number: 3,
        title: 'Array methods test: map, filter, reduce and find',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'This is a test on `map()`, `filter()`, `reduce()` and `find()`. It uses your register data, so you can check every answer by hand.',
          },

          { type: 'heading', text: 'A. Data' },
          {
            type: 'paragraph',
            text: 'Use your six units after the Stage 2 changes. Reuse your functions `isOccupied`, `getBalance` and `getTenantName`.',
          },
          {
            type: 'table',
            headers: ['unitNumber', 'rent', 'paid', 'tenant'],
            rows: [
              ['A1', '18000', '18000', 'Wanjiku'],
              ['A2', '22000', '17000', 'Otieno'],
              ['B1', '25000', '25000', 'Kamau'],
              ['B2', '24000', '0', 'null'],
              ['B3', '20000', '5000', 'Achieng'],
              ['C1', '26000', '0', 'Mwangi'],
            ],
          },

          { type: 'heading', text: 'B. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Use no `for` or `while` loops in Parts 1 to 4.',
              'Use arrow functions in the callbacks.',
              'Do not change the original `units` array. Check it at the end.',
              'Use `const`.',
              'Run the file with `"use strict";` on line 1.',
            ],
          },

          { type: 'heading', text: 'C. Part 1: filter()' },
          { type: 'paragraph', text: 'Write each result in a variable. Print it.' },
          {
            type: 'list',
            ordered: true,
            items: [
              '`occupiedUnits`: the occupied units only.',
              '`unitsWithArrears`: the occupied units with a balance above 0.',
            ],
          },

          { type: 'heading', text: 'D. Part 2: map()' },
          {
            type: 'list',
            ordered: true,
            items: [
              '`unitNumbers`: an array of all unit numbers.',
              '`tenantNames`: an array of all tenant names. A vacant unit shows `Vacant`.',
              '`balances`: an array with the balance of each occupied unit. Chain `filter` and `map`.',
            ],
          },

          { type: 'heading', text: 'E. Part 3: reduce()' },
          {
            type: 'list',
            ordered: true,
            items: [
              '`expectedRent`: the total rent of the occupied units.',
              '`totalPaid`: the total paid by the occupied units.',
              '`totalArrears`: the total of the balances of the occupied units.',
              '`highestArrearsUnit`: the unit object with the highest balance. `reduce` must return the whole unit, not a number.',
            ],
          },

          { type: 'heading', text: 'F. Part 4: find()' },
          {
            type: 'list',
            ordered: true,
            items: [
              'The unit with the number B2.',
              'The first unit with arrears above 10000.',
              'The unit with the number Z9. Print the result.',
            ],
          },

          { type: 'heading', text: 'G. Part 5: one chain' },
          {
            type: 'paragraph',
            text: 'Write one chained expression. It returns an array of the unit numbers of the occupied units that have arrears. Use `filter` and `map` only.',
          },

          { type: 'heading', text: 'H. Part 6: predict the output' },
          { type: 'paragraph', text: 'Answer before you run it. Say why.' },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const nums = [1, 2, 3, 4];',
              'const a = nums.map(n => n * 2);',
              'const b = nums.filter(n => n > 2);',
              'const c = nums.reduce((sum, n) => sum + n, 0);',
              'const d = nums.find(n => n > 5);',
              'console.log(a, b, c, d);',
              'console.log(nums);'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code('const e = nums.map(n => { n * 2 });', 'console.log(e);'),
          },
          {
            type: 'code',
            language: 'javascript',
            code: 'console.log([].reduce((sum, n) => sum + n));',
          },

          { type: 'heading', text: 'I. Checks' },
          {
            type: 'paragraph',
            text: 'No expected values are given. Work them out by hand from the table first. Then compare.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Check 1: the sum of your `balances` array must equal `totalArrears`. Make it print `true` or `false`.',
              'Check 2: `unitsWithArrears.length` must equal the length of the Part 5 result.',
              'Check 3: print `units.length`. It must still be 6.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },
    ],
  },

  keyTakeaways: [
    'An object stores related information about one thing as key-value pairs. An array stores an ordered list of values.',
    'Read an object property with dot notation (`employee.name`) or bracket notation (`employee["name"]`).',
    '`const` stops you from replacing the whole object. It does not stop you from changing its properties.',
    'A function inside an object is a method. In a method, `this` is the object that owns it.',
    'Array indexes start at 0. The last index is `length - 1`.',
    '`push()`, `pop()`, `shift()` and `unshift()` change the original array.',
    '`forEach()` does an action for each item. `map()` changes each item. `filter()` keeps the matching items. `find()` returns the first match. `reduce()` combines all items into one result.',
    'Real applications often use an array of objects. For example, `employees[0].name`.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node employees.js`. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: Working with objects',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects',
      description: 'The official guide to JavaScript objects.',
    },
    {
      label: 'MDN: Array reference',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
      description: 'Every array property and method, with examples.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%201%20Day%204%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 1, day: 3 },
  next: { week: 1, day: 5},
}