// Project JS, Week 2, Day 4: Destructuring, Spread, Rest and Modules

import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week2Day4: LessonDay = {
  course: 'project-js',
  week: 2,
  day: 4,
  lessonNumber: 9,
  title: 'Destructuring, Spread, Rest and Modules',
  seoTitle: 'JavaScript Destructuring, Spread, Rest and Modules Explained | Project JS Week 2 Day 4',
  description:
    'Learn array and object destructuring, the spread operator, rest parameters and JavaScript modules (import and export). Free lesson with two practice problems.',
  estimatedMinutes: 120,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Lesson 9 of Project JavaScript.',
    },
    {
      type: 'paragraph',
      text: 'Today we focus on writing cleaner, more organized JavaScript. These concepts are very important when you work with React, Node.js and larger applications.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter.',
    },
  ],

  objectives: [
    'Extract values from arrays and objects using destructuring.',
    'Understand the spread operator (`...`).',
    'Use rest parameters to handle many arguments.',
    'Understand the difference between spread and rest.',
    'Organize JavaScript code into separate files.',
    'Use `export` and `import` to share functions between files.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'array-destructuring',
      part: 'Part 1',
      title: 'Array destructuring',
      minutes: 20,
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          title: 'Destructuring',
          text: 'Destructuring is a JavaScript feature that extracts values from arrays, or properties from objects, and assigns them to variables. You extract several values in one statement.',
        },
        { type: 'heading', text: 'A. Array destructuring' },
        { type: 'paragraph', text: 'Look at this array:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const employee = ["Philip", "IT", 60000];',
        },
        { type: 'paragraph', text: 'Before, you read its values like this:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = ["Philip", "IT", 60000];',
            '',
            'const name = employee[0];',
            'const department = employee[1];',
            'const salary = employee[2];',
            '',
            'console.log(name);',
            'console.log(department);',
            'console.log(salary);'
          ),
          output: 'Philip\nIT\n60000',
        },
        { type: 'paragraph', text: 'With destructuring:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = ["Philip", "IT", 60000];',
            '',
            'const [name, department, salary] = employee;',
            '',
            'console.log(name);',
            'console.log(department);',
            'console.log(salary);'
          ),
          output: 'Philip\nIT\n60000',
        },
        { type: 'paragraph', text: 'How does it work? JavaScript takes the values by position.' },
        {
          type: 'table',
          headers: ['Array position', 'Assigned variable', 'Value'],
          rows: [
            ['`employee[0]`', '`name`', '`"Philip"`'],
            ['`employee[1]`', '`department`', '`"IT"`'],
            ['`employee[2]`', '`salary`', '`60000`'],
          ],
        },
        { type: 'paragraph', text: 'The order matters. Look at this:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = ["Philip", "IT", 60000];',
            '',
            'const [salary, name, department] = employee;',
            '',
            'console.log(salary);',
            'console.log(name);',
            'console.log(department);'
          ),
          output: 'Philip\nIT\n60000',
          caption: 'salary holds "Philip". name holds "IT". department holds 60000.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Position, not name',
          text: 'JavaScript does not match variable names to array values. It uses position.',
        },

        { type: 'heading', text: 'Skipping values' },
        { type: 'paragraph', text: 'You can skip values that you do not need.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = ["Philip", "IT", 60000];',
            '',
            'const [name, , salary] = employee;',
            '',
            'console.log(name);',
            'console.log(salary);'
          ),
          output: 'Philip\n60000',
        },
        { type: 'paragraph', text: 'The empty space between the commas skips the second value.' },

        { type: 'heading', text: 'Default values' },
        {
          type: 'paragraph',
          text: 'You can give a default value for the case that an array item is missing or `undefined`.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = ["Philip"];',
            '',
            'const [name, department = "Not assigned"] = employee;',
            '',
            'console.log(name);',
            'console.log(department);'
          ),
          output: 'Philip\nNot assigned',
        },
        { type: 'paragraph', text: 'JavaScript uses the default because the second position has no value.' },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'object-destructuring',
      part: 'Part 2',
      title: 'Object destructuring',
      minutes: 20,
      blocks: [
        {
          type: 'paragraph',
          text: 'Array destructuring uses positions. Object destructuring uses property names.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    department: "IT",',
            '    salary: 60000',
            '};',
            '',
            'const { name, department, salary } = employee;',
            '',
            'console.log(name);',
            'console.log(department);',
            'console.log(salary);'
          ),
          output: 'Philip\nIT\n60000',
        },
        {
          type: 'paragraph',
          text: 'JavaScript looks for properties with the same names. Unlike arrays, the order does not matter. This line works in the same way:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'const { salary, name, department } = employee;',
        },

        { type: 'heading', text: 'Renaming variables' },
        {
          type: 'paragraph',
          text: 'Sometimes you want to store a property under a different variable name.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = { name: "Philip", salary: 60000 };',
            '',
            'const { name: employeeName } = employee;',
            '',
            'console.log(employeeName);'
          ),
          output: 'Philip',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`name` is the original property.',
            '`employeeName` is the new variable.',
          ],
        },
        {
          type: 'paragraph',
          text: 'This is useful when two objects have properties with the same name.',
        },

        { type: 'heading', text: 'Default values' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    salary: 60000',
            '};',
            '',
            'const {',
            '    name,',
            '    department = "IT"',
            '} = employee;',
            '',
            'console.log(name);',
            'console.log(department);'
          ),
          output: 'Philip\nIT',
        },
        {
          type: 'paragraph',
          text: '`department` does not exist in the object, so JavaScript uses the default value.',
        },

        { type: 'heading', text: 'Nested object destructuring' },
        { type: 'paragraph', text: 'Objects can contain other objects.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    salary: 60000,',
            '    address: {',
            '        city: "Nairobi",',
            '        country: "Kenya"',
            '    }',
            '};',
            '',
            'const {',
            '    name,',
            '    address: { city, country }',
            '} = employee;',
            '',
            'console.log(name);',
            'console.log(city);',
            'console.log(country);'
          ),
          output: 'Philip\nNairobi\nKenya',
        },
        {
          type: 'paragraph',
          text: 'See that `address` is not a variable here. We extracted its inner properties.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'When to use destructuring',
          text: 'Use it when you need to extract values from objects or arrays. It is very common with API responses, function parameters and React components.',
        },

        { type: 'heading', text: 'Destructuring an array of objects' },
        {
          type: 'paragraph',
          text: 'You can combine both kinds. The array pattern follows positions. The object pattern inside it follows property names.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { id: 1, name: "Philip", salary: 60000 },',
            '    { id: 2, name: "Daniel", salary: 75000 },',
            '    { id: 3, name: "John", salary: 50000 }',
            '];',
            '',
            'const [',
            '    { name: firstEmployee },',
            '    { name: secondEmployee },',
            '    { name: thirdEmployee }',
            '] = employees;',
            '',
            'console.log(firstEmployee);',
            'console.log(secondEmployee);',
            'console.log(thirdEmployee);'
          ),
          output: 'Philip\nDaniel\nJohn',
        },
        { type: 'paragraph', text: 'Break it down:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`[ ]` means that we access items of an array by position.',
            '`{ }` means that we extract properties of an object.',
            '`{ name: firstEmployee }` extracts `name` from the first object and renames it to `firstEmployee`.',
          ],
        },
        { type: 'paragraph', text: 'You can extract many properties from each object:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { id: 1, name: "Philip", salary: 60000 },',
            '    { id: 2, name: "Daniel", salary: 75000 }',
            '];',
            '',
            'const [',
            '    { id: firstId, name: firstName, salary: firstSalary },',
            '    { id: secondId, name: secondName, salary: secondSalary }',
            '] = employees;',
            '',
            'console.log(firstName, firstSalary);',
            'console.log(secondName, secondSalary);'
          ),
          output: 'Philip 60000\nDaniel 75000',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Remember',
          text: 'Array destructuring follows the position of items. Object destructuring follows property names. This is useful for API responses, employee records and database results.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Take a 10 minute break',
          text: 'Stand up. Drink water. Look away from the screen. Then come back.',
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'spread-operator',
      part: 'Part 3',
      title: 'The spread operator',
      minutes: 30,
      blocks: [
        {
          type: 'paragraph',
          text: 'The spread operator (`...`) expands the items of an array or the properties of an object.',
        },
        { type: 'heading', text: 'A. Spreading arrays' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const firstGroup = ["Philip", "Daniel"];',
            '',
            'const secondGroup = ["Mary", "John"];',
            '',
            'const allEmployees = [...firstGroup, ...secondGroup];',
            '',
            'console.log(allEmployees);'
          ),
          output: "[ 'Philip', 'Daniel', 'Mary', 'John' ]",
        },
        {
          type: 'paragraph',
          text: 'The `...` expands the items of each array into the new array. Without spread, you make a nested array:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const firstGroup = ["Philip", "Daniel"];',
            'const secondGroup = ["Mary", "John"];',
            '',
            'const allEmployees = [firstGroup, secondGroup];',
            '',
            'console.log(allEmployees);'
          ),
          output: "[ [ 'Philip', 'Daniel' ], [ 'Mary', 'John' ] ]",
        },

        { type: 'heading', text: 'B. Copying arrays' },
        { type: 'paragraph', text: 'Spread makes a shallow copy of an array.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const originalEmployees = ["Philip", "Daniel", "Mary"];',
            '',
            'const copiedEmployees = [...originalEmployees];',
            '',
            'copiedEmployees.push("John");',
            '',
            'console.log(originalEmployees);',
            'console.log(copiedEmployees);'
          ),
          output:
            "[ 'Philip', 'Daniel', 'Mary' ]\n[ 'Philip', 'Daniel', 'Mary', 'John' ]",
        },
        {
          type: 'paragraph',
          text: 'The original array did not change. Use this when you want a changed version of an array and you must keep the original.',
        },

        { type: 'heading', text: 'C. Spreading objects' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    department: "IT",',
            '    salary: 60000',
            '};',
            '',
            'const updatedEmployee = {',
            '    ...employee,',
            '    salary: 70000',
            '};',
            '',
            'console.log(updatedEmployee);'
          ),
          output: "{ name: 'Philip', department: 'IT', salary: 70000 }",
        },
        {
          type: 'paragraph',
          text: 'The spread copies the existing properties. The new `salary` replaces the old value.',
        },
        { type: 'heading', text: 'Property order matters' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    department: "IT",',
            '    salary: 60000',
            '};',
            '',
            'const updatedEmployee = {',
            '    salary: 70000,',
            '    ...employee',
            '};',
            '',
            'console.log(updatedEmployee.salary);'
          ),
          output: '60000',
        },
        {
          type: 'paragraph',
          text: 'Here the spread comes after the new `salary`. `employee` has `salary: 60000`, and that later value replaces 70000.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Duplicate keys',
          text: 'When an object has duplicate keys, the last value wins.',
        },

        { type: 'heading', text: 'D. Adding properties' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    salary: 60000',
            '};',
            '',
            'const updatedEmployee = {',
            '    ...employee,',
            '    department: "IT",',
            '    active: true',
            '};',
            '',
            'console.log(updatedEmployee);'
          ),
          output: "{ name: 'Philip', salary: 60000, department: 'IT', active: true }",
        },

        { type: 'heading', text: 'E. Shallow copy: a very important idea' },
        {
          type: 'paragraph',
          text: 'Spread makes a shallow copy. It does not make a deep copy. First, a simple object:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    city: "Nairobi"',
            '};',
            '',
            'const copiedEmployee = { ...employee };',
            '',
            'copiedEmployee.city = "Mombasa";',
            '',
            'console.log(employee.city);',
            'console.log(copiedEmployee.city);'
          ),
          output: 'Nairobi\nMombasa',
        },
        {
          type: 'paragraph',
          text: 'The spread makes a new outer object and copies its properties. These are two separate objects. A change to one does not change the other.',
        },
        { type: 'paragraph', text: 'Now add a nested object:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    address: {',
            '        city: "Nairobi"',
            '    }',
            '};',
            '',
            'const copiedEmployee = { ...employee };',
            '',
            'copiedEmployee.address.city = "Mombasa";',
            '',
            'console.log(employee.address.city);',
            'console.log(copiedEmployee.address.city);'
          ),
          output: 'Mombasa\nMombasa',
        },
        { type: 'paragraph', text: 'Why do both show Mombasa?' },
        {
          type: 'list',
          ordered: true,
          items: [
            'JavaScript makes a new outer object.',
            'The `address` property holds an object.',
            'The spread copies the reference to that object. It does not make a new nested object.',
            'Both outer objects point to the same `address` object in memory.',
            'When you change `city`, JavaScript follows the reference and changes the shared object.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Two objects, one address',
          text: '`employee` and `copiedEmployee` are different objects. Their `address` properties point to the same object.',
        },
        { type: 'heading', text: 'How to prevent this' },
        { type: 'paragraph', text: 'Use a nested spread to copy the inner object as well.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    address: {',
            '        city: "Nairobi"',
            '    }',
            '};',
            '',
            'const copiedEmployee = {',
            '    ...employee,',
            '    address: {',
            '        ...employee.address',
            '    }',
            '};',
            '',
            'copiedEmployee.address.city = "Mombasa";',
            '',
            'console.log(employee.address.city);',
            'console.log(copiedEmployee.address.city);'
          ),
          output: 'Nairobi\nMombasa',
        },
        {
          type: 'paragraph',
          text: 'Now there is a new outer object and a new `address` object. The values are independent.',
        },
        { type: 'heading', text: 'The same rule for arrays' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    {',
            '        name: "Philip",',
            '        address: { city: "Nairobi" }',
            '    }',
            '];',
            '',
            'const copiedEmployees = [...employees];',
            '',
            'copiedEmployees[0].address.city = "Mombasa";',
            '',
            'console.log(employees[0].address.city);'
          ),
          output: 'Mombasa',
        },
        {
          type: 'paragraph',
          text: 'The array was copied. The object inside it was not copied.',
        },
        {
          type: 'table',
          headers: ['Operation', 'What happens'],
          rows: [
            ['`[...array]`', 'New array. Same nested object references.'],
            ['`{...object}`', 'New object. Same nested object references.'],
            [
              '`{...object, address: {...object.address}}`',
              'New outer object and new `address` object.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why this matters',
          text: 'This idea is very important in React state management. When you understand references, you understand why a direct change to state can cause problems.',
        },

        { type: 'heading', text: 'Check your understanding' },
        { type: 'paragraph', text: 'Read this code. Predict the answer before you read on.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const person = {',
            '    name: "Philip",',
            '    skills: ["JavaScript", "React"]',
            '};',
            '',
            'const copiedPerson = { ...person };',
            '',
            'copiedPerson.name = "Daniel";',
            'copiedPerson.skills.push("Node.js");',
            '',
            'console.log(person.name);',
            'console.log(person.skills);'
          ),
          output: "Philip\n[ 'JavaScript', 'React', 'Node.js' ]",
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why',
          text: '`name` is a primitive value, so a change to the copy does not change the original. `skills` is an array (an object), so both objects hold a reference to the same array. The `push` changes both.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'rest-parameters',
      part: 'Part 4',
      title: 'Rest parameters',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'Now we meet something that looks exactly like spread, but has a different purpose.',
        },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Rest parameters',
          text: 'Rest parameters let a function accept any number of arguments and collect them into one array.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateTotal(...numbers) {',
            '',
            '    return numbers.reduce((total, number) => total + number, 0);',
            '',
            '}',
            '',
            'console.log(calculateTotal(100, 200, 300, 400));'
          ),
          output: '1000',
        },
        {
          type: 'paragraph',
          text: 'The `...numbers` collects all the arguments. For the call `calculateTotal(100, 200, 300, 400)`, JavaScript makes `numbers = [100, 200, 300, 400]`. The function then uses `reduce()` to add them.',
        },
        { type: 'heading', text: 'Rest with ordinary parameters' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateEmployeePayroll(employeeName, ...allowances) {',
            '',
            '    const totalAllowances = allowances.reduce((total, amount) => {',
            '        return total + amount;',
            '    }, 0);',
            '',
            '    console.log(employeeName);',
            '    console.log(totalAllowances);',
            '}',
            '',
            'calculateEmployeePayroll("Philip", 5000, 3000, 2000);'
          ),
          output: 'Philip\n10000',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`employeeName` receives `"Philip"`.',
            '`allowances` receives `[5000, 3000, 2000]`.',
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Rest must be last',
          text: 'A rest parameter must be the last parameter of a function.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            '// Valid',
            'function example(name, ...values) {}',
            '',
            '// Invalid',
            'function example(...values, name) {}'
          ),
        },

        { type: 'heading', text: 'Spread versus rest' },
        {
          type: 'paragraph',
          text: 'This is one of the most important differences in today\'s lesson. Both use the same three dots. The place where you use them decides the purpose.',
        },
        {
          type: 'table',
          headers: ['', 'Spread', 'Rest'],
          rows: [
            ['Purpose', 'Expands values', 'Collects values'],
            ['Example', '`const combined = [...numbers, 4, 5];`', '`function addNumbers(...numbers) { return numbers; }`'],
            [
              'What it does',
              'Takes values out of an array or object and puts them into another structure.',
              'Gathers many arguments, or the remaining properties, into one variable.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'How to remember',
          text: 'Spread takes things out. Rest gathers things together.',
        },

        { type: 'heading', text: 'Rest with object destructuring' },
        { type: 'paragraph', text: 'You can also use rest to collect the remaining properties of an object.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    department: "IT",',
            '    salary: 60000,',
            '    location: "Nairobi"',
            '};',
            '',
            'const { name, ...otherDetails } = employee;',
            '',
            'console.log(name);',
            'console.log(otherDetails);'
          ),
          output: "Philip\n{ department: 'IT', salary: 60000, location: 'Nairobi' }",
        },
        {
          type: 'paragraph',
          text: '`name` is extracted on its own. The other properties go into `otherDetails`.',
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'modules',
      part: 'Part 5',
      title: 'JavaScript modules',
      minutes: 20,
      blocks: [
        {
          type: 'paragraph',
          text: 'Until now, most examples used one file. A real application can have hundreds or thousands of functions. Imagine that you put all of this in one file:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Employee registration.',
            'Payroll calculations.',
            'Authentication.',
            'Database connections.',
            'Payment processing.',
            'Reporting.',
          ],
        },
        {
          type: 'paragraph',
          text: 'That file is very difficult to manage. Modules solve this problem. They let us divide code into separate files and share functions between them.',
        },
        {
          type: 'callout',
          variant: 'definition',
          title: 'Module',
          text: 'A JavaScript module is a file that contains code. The file can export functions and values for other files to import.',
        },
        { type: 'paragraph', text: 'Imagine this folder:' },
        {
          type: 'table',
          headers: ['File', 'Job'],
          rows: [
            ['`salary.js`', 'Payroll functions'],
            ['`employee.js`', 'Employee functions'],
            ['`app.js`', 'Main application'],
            ['`index.html`', 'Browser entry point'],
          ],
        },
        { type: 'paragraph', text: 'Each file has one responsibility. Now see how they talk to each other.' },

        { type: 'heading', text: 'A. Exporting functions' },
        { type: 'paragraph', text: 'Inside `salary.js`:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'export function calculateGrossSalary(basicSalary, allowance) {',
            '',
            '    return basicSalary + allowance;',
            '',
            '}',
            '',
            'export function calculateTax(grossSalary) {',
            '',
            '    return grossSalary * 0.10;',
            '',
            '}'
          ),
          caption: 'salary.js',
        },
        { type: 'paragraph', text: 'The `export` keyword makes these functions available to other modules.' },

        { type: 'heading', text: 'B. Importing functions' },
        { type: 'paragraph', text: 'Inside `app.js`:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'import {',
            '    calculateGrossSalary,',
            '    calculateTax',
            '} from "./salary.js";',
            '',
            'const grossSalary = calculateGrossSalary(60000, 8000);',
            '',
            'const tax = calculateTax(grossSalary);',
            '',
            'console.log(grossSalary);',
            'console.log(tax);'
          ),
          caption: 'app.js',
        },
        { type: 'paragraph', text: 'Output:' },
        { type: 'code', language: 'text', code: '68000\n6800' },
        { type: 'paragraph', text: 'Look at the import:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`import` tells JavaScript that we want something from another module.',
            'The curly braces hold the named exports that we need.',
            '`"./salary.js"` names the file.',
            '`./` means that the file is in the current folder.',
          ],
        },
        {
          type: 'paragraph',
          text: 'We now use these functions in `app.js` without writing them again.',
        },

        { type: 'heading', text: 'C. Default exports' },
        { type: 'paragraph', text: 'JavaScript also has default exports. Inside `employee.js`:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function displayEmployee(name, department) {',
            '',
            '    console.log(`${name} works in ${department}`);',
            '',
            '}',
            '',
            'export default displayEmployee;'
          ),
          caption: 'employee.js',
        },
        { type: 'paragraph', text: 'To import it:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'import displayEmployee from "./employee.js";',
            '',
            'displayEmployee("Philip", "IT");'
          ),
          caption: 'app.js',
        },
        { type: 'paragraph', text: 'Output:' },
        { type: 'code', language: 'text', code: 'Philip works in IT' },
        {
          type: 'table',
          headers: ['Named export', 'Default export'],
          rows: [
            ['Uses `export` before a declaration, or `export { ... }`.', 'Uses `export default`.'],
            ['Imported with `{}`.', 'Imported without `{}`.'],
            ['The import name normally matches the export name.', 'The importer can choose a different name.'],
            ['A module can have many named exports.', 'A module has one default export.'],
          ],
        },

        { type: 'heading', text: 'D. Named and default exports together' },
        { type: 'paragraph', text: 'A file can have both.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'export const companyName = "Philip Dev Labs";',
            '',
            'export function calculateTax(amount) {',
            '    return amount * 0.10;',
            '}',
            '',
            'export default function displayCompany() {',
            '    console.log(companyName);',
            '}'
          ),
          caption: 'company.js',
        },
        { type: 'paragraph', text: 'Import them:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'import displayCompany, {',
            '    companyName,',
            '    calculateTax',
            '} from "./company.js";'
          ),
        },
        { type: 'paragraph', text: 'The default import comes first. The named imports follow.' },

        { type: 'heading', text: 'E. Run modules' },
        {
          type: 'paragraph',
          text: 'A browser must know that your JavaScript file is a module. In `index.html`:',
        },
        {
          type: 'code',
          language: 'html',
          code: code(
            '<!DOCTYPE html>',
            '<html>',
            '<head>',
            '    <title>Employee System</title>',
            '</head>',
            '<body>',
            '',
            '    <h1>Employee Management System</h1>',
            '',
            '    <script type="module" src="./app.js"></script>',
            '',
            '</body>',
            '</html>'
          ),
        },
        {
          type: 'paragraph',
          text: 'The `type="module"` tells the browser to run the file as an ES module. This enables `import` and `export`.',
        },
        { type: 'heading', text: 'What about Node.js?' },
        {
          type: 'paragraph',
          text: 'Node.js also supports modules. In a Node.js project, you can turn on the module syntax in `package.json`:',
        },
        {
          type: 'code',
          language: 'text',
          code: code('{', '    "type": "module"', '}'),
        },
        { type: 'paragraph', text: 'Then you can write:' },
        {
          type: 'code',
          language: 'javascript',
          code: 'import express from "express";',
        },
        {
          type: 'paragraph',
          text: 'We use this when we start Node.js and Express in Week 4. For small tests, you can also name your files with the `.mjs` ending, for example `main.mjs`. Run it with `node main.mjs`.',
        },
      ],
    },

    // ───────────────────────── PART 6 ─────────────────────────
    {
      id: 'together-summary',
      part: 'Part 6',
      title: 'Bringing it together, mistakes and summary',
      minutes: 10,
      blocks: [
        {
          type: 'paragraph',
          text: 'Combine destructuring, spread, rest and modules. Start with an employee record:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employee = {',
            '    name: "Philip",',
            '    department: "IT",',
            '    salary: 60000',
            '};'
          ),
        },
        { type: 'heading', text: 'A. Step 1: Destructure' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const { name, salary } = employee;',
        },
        { type: 'paragraph', text: 'We extract the properties that we need.' },
        { type: 'heading', text: 'B. Step 2: Spread' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const updatedEmployee = {', '    ...employee,', '    salary: 70000', '};'),
        },
        { type: 'paragraph', text: 'We make a new employee object with a new salary.' },
        { type: 'heading', text: 'C. Step 3: Rest' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function calculateAllowances(...allowances) {',
            '',
            '    return allowances.reduce((total, amount) => total + amount, 0);',
            '',
            '}'
          ),
        },
        { type: 'paragraph', text: 'We collect many allowance arguments into one array.' },
        { type: 'heading', text: 'D. Step 4: Modules' },
        {
          type: 'paragraph',
          text: 'We move `calculateAllowances()` into its own file and export it. Then other files can use it.',
        },

        { type: 'heading', text: 'Common mistakes' },
        {
          type: 'table',
          headers: ['Mistake', 'Correct understanding'],
          rows: [
            ['Mixing up array and object destructuring', 'Arrays use positions. Objects use property names.'],
            ['Thinking that spread makes a deep copy', 'Spread makes a shallow copy.'],
            ['Forgetting the order of properties in object spread', 'The last duplicate property wins.'],
            ['Putting a rest parameter before another parameter', 'Rest must be last.'],
            ['Importing a named export without braces', 'Named imports need `{}`.'],
            ['Forgetting `type="module"` in browser HTML', 'Browser entry scripts need module mode.'],
            ['Using the wrong relative file path', 'Check the location of the importing file.'],
          ],
        },

        { type: 'heading', text: 'Lesson summary: six key concepts' },
        {
          type: 'cards',
          items: [
            { title: 'Array destructuring', text: 'Extract values by array position.' },
            { title: 'Object destructuring', text: 'Extract values by property name.' },
            { title: 'Spread operator', text: 'Expand values and make shallow copies.' },
            { title: 'Rest parameters', text: 'Collect many values into an array or object.' },
            { title: 'Named and default exports', text: 'Make functions and values available to other files.' },
            { title: 'Imports', text: 'Bring functions and values from other modules into your file.' },
          ],
        },

        { type: 'heading', text: 'What comes next?' },
        {
          type: 'paragraph',
          text: 'Week 2, Day 5 is the final lesson of Week 2: Asynchronous JavaScript. We cover:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Synchronous and asynchronous execution.',
            'The JavaScript event loop.',
            'Callbacks in asynchronous operations.',
            'Promises, `.then()` and `.catch()`.',
            '`async` and `await`.',
            'Error handling with `try...catch`.',
            'Practical API requests with `fetch()`.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Real applications talk to servers, databases and external APIs. These operations take time. JavaScript must handle them without blocking the application.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 7',
    title: 'Practical assessment',
    minutes: 120,
    intro: [
      {
        type: 'paragraph',
        text: 'Now you prove what you learned. There are two problems. Write the code yourself, from an empty file.',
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
        text: 'When your program works, send your code as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. Write your name, "Week 2 Day 4", the output that you got and the part you are not sure about. You get feedback on what to improve.',
      },
    ],
    exercises: [
      // ───────────── EXERCISE 1 ─────────────
      {
        id: 'w2d4-e1',
        number: 1,
        title: 'Rent Payments Desk',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'Topics: destructuring, spread, rest, modules. You work at a property office. The office keeps a list of rent payments. You must read the data, change it without damaging the original, and split the code into modules.',
          },

          { type: 'heading', text: 'A. Data' },
          {
            type: 'paragraph',
            text: 'Copy this to the top of your file. Use `"use strict";` on line 1.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '"use strict";',
              '',
              'const payments = [',
              '    { id: 1, tenant: { name: "Wanjiru", unit: "A1", phone: "0711000001" }, amount: 15000, method: "M-Pesa", tags: ["rent", "on-time"] },',
              '    { id: 2, tenant: { name: "Otieno", unit: "B2", phone: "0711000002" }, amount: 12000, method: "Cash", tags: ["rent"] },',
              '    { id: 3, tenant: { name: "Kamau", unit: "A3", phone: "0711000003" }, amount: 15000, tags: ["rent", "late"] },',
              '    { id: 4, tenant: { name: "Achieng", unit: "C1", phone: "0711000004" }, amount: 5000, method: "M-Pesa", tags: ["deposit"] },',
              '    { id: 5, tenant: { name: "Mwangi", unit: "B1", phone: "0711000005" }, amount: 12000, method: "Bank", tags: ["rent", "late"] },',
              '    { id: 6, tenant: { name: "Njeri", unit: "A2", phone: "0711000006" }, amount: 8000, tags: ["water"] },',
              '];'
            ),
          },
          { type: 'paragraph', text: 'Payments 3 and 6 have no `method` key. Remember this.' },

          { type: 'heading', text: 'B. Rules for the whole problem' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Use destructuring, spread or rest where the task says so. Do not use the `payment.tenant.name` style when the task says destructure.',
              'Never change `payments`. All your functions return new values.',
              'Use `const`. Use `===`. Name every value clearly.',
            ],
          },

          { type: 'heading', text: 'C. Stage 1: Object destructuring' },
          { type: 'paragraph', text: 'Write one line for each task. Then print the values.' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Take `id` and `amount` from `payments[0]`.',
              'Take `name` and `unit` from `payments[1]`. They are inside `tenant`. Use one destructuring line.',
              'Take `method` from `payments[2]`. Rename it to `paymentMethod`. Give it the default `"Unknown"`.',
            ],
          },
          {
            type: 'table',
            headers: ['Print', 'Expected'],
            rows: [
              ['Task 1', '`1 15000`'],
              ['Task 2', '`Otieno B2`'],
              ['Task 3', '`Unknown`'],
            ],
          },

          { type: 'heading', text: 'D. Stage 2: Array destructuring' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Take the first two payments from `payments` into `first` and `second`. Print their ids.',
              'Take only the third payment. Skip the first two. Print the tenant name.',
              'Take the tags of `payments[0]`. Put the first tag in `firstTag`. Put all other tags in `otherTags`.',
              'Swap two variables without a third variable. Swap here, then print `a` and `b`.',
            ],
          },
          {
            type: 'code',
            language: 'javascript',
            code: code('let a = "Cash";', 'let b = "M-Pesa";', '// swap here, then print a and b'),
          },
          {
            type: 'table',
            headers: ['Print', 'Expected'],
            rows: [
              ['Task 1', '`1 2`'],
              ['Task 2', '`Kamau`'],
              ['Task 3', "`rent [ 'on-time' ]`"],
              ['Task 4', '`M-Pesa Cash`'],
            ],
          },

          { type: 'heading', text: 'E. Stage 3: Destructuring in parameters' },
          {
            type: 'paragraph',
            text: 'Write `describePayment`. Destructure in the parameter list. Do not use a name for the whole payment. It returns: `#3 Kamau (A3) paid 15000 by Unknown`. If `method` is missing, the text uses `Unknown`. Use a default in the parameter. Write the template literal with backticks.',
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`describePayment(payments[2])`', '`#3 Kamau (A3) paid 15000 by Unknown`'],
              ['`describePayment(payments[0])`', '`#1 Wanjiru (A1) paid 15000 by M-Pesa`'],
            ],
          },

          { type: 'heading', text: 'F. Stage 4: Spread' },
          { type: 'paragraph', text: 'Write these functions. Each one returns a new value.' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`addPayment(list, payment)` returns a new array with the payment at the end.',
              '`withMethod(payment, method)` returns a copy of the payment with a new method.',
              '`markLate(payment)` returns a copy of the payment. The copy has the tag `"late"` added at the end of `tags`.',
              'Join the tags of `payments[0]` and `payments[1]` into one array with spread.',
              'Find the largest amount. Use `Math.max` with spread.',
            ],
          },
          {
            type: 'paragraph',
            text: 'For test 1, use this payment:',
          },
          {
            type: 'code',
            language: 'javascript',
            code: '{ id: 7, tenant: { name: "Ruto", unit: "C2", phone: "0711000007" }, amount: 9000, tags: [] }',
          },
          {
            type: 'table',
            headers: ['Test', 'Expected'],
            rows: [
              ['New list length, old list length, `newList === payments`', '`7 6 false`'],
              ['`withMethod(payments[2], "Cash").method`, then `payments[2].method`', '`Cash undefined`'],
              [
                '`markLate(payments[0]).tags`, then `payments[0].tags`',
                "`[ 'rent', 'on-time', 'late' ]` then `[ 'rent', 'on-time' ]`",
              ],
              ['Task 4', "`[ 'rent', 'on-time', 'rent' ]`"],
              ['Task 5', '`15000`'],
            ],
          },

          { type: 'heading', text: 'G. Stage 5: Rest' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Write `sumAll(...numbers)`. It adds any count of numbers.',
              'Write `average(label, ...numbers)`. It returns text like `Rent: 11166.67`. With no numbers, it returns `Empty: 0.00` (for the label `"Empty"`).',
              'Write `toPublic(payment)`. It returns a copy of the payment without `tenant.phone`. Use rest inside destructuring. Do not use `delete`.',
            ],
          },
          { type: 'paragraph', text: 'Make the amounts array first:' },
          {
            type: 'code',
            language: 'javascript',
            code: 'const amounts = payments.map(p => p.amount);',
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`sumAll(...amounts)`', '`67000`'],
              ['`sumAll()`', '`0`'],
              ['`sumAll(5)`', '`5`'],
              ['`average("Rent", ...amounts)`', '`Rent: 11166.67`'],
              ['`average("Empty")`', '`Empty: 0.00`'],
              ['`toPublic(payments[0]).tenant`', "`{ name: 'Wanjiru', unit: 'A1' }`"],
              ['`"phone" in payments[0].tenant`', '`true`'],
            ],
          },

          { type: 'heading', text: 'H. Stage 6: Modules' },
          {
            type: 'paragraph',
            text: 'You do not need to run this stage. Write the answers in a text file or in comments. If you want to run it, name the files with `.mjs`. The code is split into three files:',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              '`data.js` holds `payments`.',
              '`helpers.js` holds `sumAll`, `average` and `describePayment`.',
              '`report.js` prints the report.',
            ],
          },
          { type: 'paragraph', text: 'Answer:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Write the export line in `data.js`. Use a default export for `payments`.',
              'Write the export line in `helpers.js`. Use named exports for the three functions.',
              'Write the two import lines in `report.js`.',
              'In `report.js`, a student writes `import sumAll from "./helpers.js";`. `sumAll` is a named export. What happens? Why?',
              'A student writes `import { sumall } from "./helpers.js";`. What happens? Why?',
              'Give one reason to split code into modules.',
            ],
          },

          { type: 'heading', text: 'I. Stage 7: Predict the output' },
          { type: 'paragraph', text: 'Answer on paper. Give a reason for each.' },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// A',
              'const [a, , b = 10, c = 20] = [1, 2, undefined, null];',
              'console.log(a, b, c);',
              '',
              '// B',
              'const { x, ...others } = { x: 1, y: 2, z: 3 };',
              'console.log(others);',
              '',
              '// C',
              'const original = { name: "Ann", tags: ["a"] };',
              'const copy = { ...original };',
              'copy.tags.push("b");',
              'console.log(original.tags);',
              '',
              '// D',
              'function f(a, ...rest) {',
              '    return rest.length;',
              '}',
              'console.log(f(1), f(1, 2, 3));',
              '',
              '// E',
              'const user = { name: "Ann" };',
              'const { name: label } = user;',
              'console.log(name);'
            ),
          },
          { type: 'paragraph', text: 'For E, say what the code prints and why.' },

          { type: 'heading', text: 'J. Stage 8: Checks' },
          {
            type: 'paragraph',
            text: 'Write these checks yourself. Each check prints `true` or `false`.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Regression for `markLate`: after the call, `payments[0].tags` is still `["rent", "on-time"]`. Save the value before the call.',
              '`addPayment`: the new list has length 7, the old list has length 6, and the two lists are not the same object.',
              '`toPublic`: the new tenant has no `phone`, and the original tenant still has `phone`.',
              'Two routes: `sumAll(...amounts)` equals the total from a `reduce` on `payments`.',
            ],
          },

          { type: 'heading', text: 'K. Write in your own words' },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is the difference between spread and rest? Both use `...`.',
              'Why does `{ ...original }` not protect `original.tags` in prediction C?',
              'What is the difference between a named export and a default export?',
            ],
          },

          { type: 'heading', text: 'L. Method' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Do Stage 7 and Stage 6 on paper first.',
              'Build one stage at a time. Run it before the next stage.',
              'After a rename, search for the old name.',
              'Test the edge cases: a missing method, an empty `sumAll()`.',
            ],
          },

          { type: 'heading', text: 'M. Send for review' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Stage 6 answers and Stage 7 answers with reasons, written before you run the code.',
              'Your three sentences.',
              'Your code.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },

      // ───────────── EXERCISE 2 ─────────────
      {
        id: 'w2d4-e2',
        number: 2,
        title: 'Day 4 Ladder: The Duka Stock Desk',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'Topics: destructuring, spread, rest, modules. This problem has small steps. Each stage has a pattern card, so you know the tool before you write the code.',
          },

          { type: 'heading', text: 'A. The pattern cards' },
          { type: 'paragraph', text: 'Keep this list open. Read the card first, then write the code.' },
          {
            type: 'table',
            headers: ['Card', 'Pattern', 'Example'],
            rows: [
              ['1', 'Take keys out of an object', '`const { name, price } = item;`'],
              ['2', 'Rename a key', '`const { name: itemName } = item;`'],
              ['3', 'Default for a missing key', '`const { discount = 0 } = item;`'],
              ['4', 'Go inside a nested object', '`const { supplier: { name } } = item;`'],
              ['5', 'Take items out of an array', '`const [first, , third] = list;`'],
              ['6', 'Spread in [ ]: new array', '`[...list, extra]`'],
              ['7', 'Spread in { }: new object', '`({ ...item, stock: 5 })`'],
              ['8', 'Spread in ( ): separate arguments', '`Math.max(...numbers)`'],
              ['9', 'Rest in a function: collect arguments', '`(...numbers) => ...`'],
              ['10', 'Rest in destructuring: collect what is left', '`const { phone, ...others } = supplier;`'],
            ],
          },
          { type: 'paragraph', text: 'Three rules to remember:' },
          {
            type: 'list',
            ordered: false,
            items: [
              'A new value after a spread replaces the old value.',
              'Spread copies one level only.',
              'A default works only for `undefined`.',
            ],
          },

          { type: 'heading', text: 'B. Data' },
          {
            type: 'paragraph',
            text: 'Put this at the top of `duka.js`. Use `"use strict";` on line 1.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '"use strict";',
              '',
              'const items = [',
              '    { sku: "S1", name: "Sugar", price: 180, stock: 20, supplier: { name: "Mumias", phone: "0722000001" }, labels: ["food", "bulk"] },',
              '    { sku: "M1", name: "Maize flour", price: 150, stock: 0, discount: 10, supplier: { name: "Unga", phone: "0722000002" }, labels: ["food"] },',
              '    { sku: "P1", name: "Soap", price: 95, stock: 40, discount: 20, supplier: { name: "Bidco", phone: "0722000003" }, labels: ["home"] },',
              '    { sku: "T1", name: "Tea leaves", price: 120, stock: 15, discount: 5, supplier: { name: "Ketepa", phone: "0722000004" }, labels: ["food", "hot"] },',
              '    { sku: "B1", name: "Broom", price: 250, stock: 8, supplier: { name: "Kenbro", phone: "0722000005" }, labels: ["home"] },',
              '];'
            ),
          },
          { type: 'paragraph', text: 'Sugar and Broom have no `discount` key.' },

          { type: 'heading', text: 'C. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Never change `items`. Every function returns a new value.',
              'Use `const` and `===`.',
              'Test the whole result of a copy function, not only the key that you changed.',
              'End each line with `;`.',
            ],
          },

          { type: 'heading', text: 'D. Stage 1: Take keys out of objects' },
          { type: 'paragraph', text: 'Use cards 1 to 4. Write one line for each task. Print the values.' },
          {
            type: 'list',
            ordered: true,
            items: [
              'From `items[0]`, take `name` and `price`.',
              'From `items[1]`, take the supplier name. Name the variable `supplierName`.',
              'From `items[0]`, take `discount` with the default `0`.',
            ],
          },
          {
            type: 'table',
            headers: ['Task', 'Expected print'],
            rows: [
              ['1', '`Sugar 180`'],
              ['2', '`Unga`'],
              ['3', '`0`'],
            ],
          },
          {
            type: 'callout',
            variant: 'note',
            text: 'In task 1, the variable name is easy to reuse by mistake. Use a different name when a name is already in use.',
          },

          { type: 'heading', text: 'E. Stage 2: Take items out of arrays' },
          { type: 'paragraph', text: 'Use card 5.' },
          {
            type: 'list',
            ordered: true,
            items: [
              'From `items`, take the first and third item. Skip the second. Print their `sku` values.',
              'From `items[0].labels`, take the first label into `firstLabel`. Put the other labels in `otherLabels`.',
              'Swap these two variables with no third variable.',
            ],
          },
          {
            type: 'code',
            language: 'javascript',
            code: code('let left = "left";', 'let right = "right";'),
          },
          {
            type: 'table',
            headers: ['Task', 'Expected print'],
            rows: [
              ['1', '`S1 P1`'],
              ['2', "`food [ 'bulk' ]`"],
              ['3', '`right left`'],
            ],
          },
          {
            type: 'paragraph',
            text: 'For task 1, the variables hold items, not skus. Name them `first` and `third`. Print `first.sku`.',
          },

          { type: 'heading', text: 'F. Stage 3: Destructure in the parameter list' },
          { type: 'paragraph', text: 'Use cards 1 and 3. Do not name the whole item.' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Write `describeItem`. It returns `S1 Sugar: KES 180 (discount 0%)`. The default discount is 0.',
              'Write `finalPrice`. It returns the price after the discount. The formula is `price - (price * discount) / 100`.',
            ],
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`describeItem(items[0])`', '`S1 Sugar: KES 180 (discount 0%)`'],
              ['`describeItem(items[2])`', '`P1 Soap: KES 95 (discount 20%)`'],
              ['`finalPrice(items[0])`', '`180`'],
              ['`finalPrice(items[2])`', '`76`'],
              ['`finalPrice(items[3])`', '`114`'],
            ],
          },

          { type: 'heading', text: 'G. Stage 4: Spread' },
          { type: 'paragraph', text: 'Use cards 6, 7 and 8. Each function returns a new value.' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`restock(item, quantity)` returns a copy of the item. The stock is the old stock plus the quantity.',
              '`addLabel(item, label)` returns a copy of the item. The label is added at the end of `labels`.',
              '`addItem(list, item)` returns a new array with the item at the end.',
              'Find the highest price. Use `Math.max` and spread. First make the prices with `map`.',
              'Join the labels of `items[0]` and `items[3]` into one array.',
            ],
          },
          { type: 'paragraph', text: 'For `addItem`, use this item:' },
          {
            type: 'code',
            language: 'javascript',
            code: '{ sku: "X1", name: "Salt", price: 40, stock: 100, supplier: { name: "Kensalt", phone: "0722000006" }, labels: [] }',
          },
          {
            type: 'table',
            headers: ['Test', 'Expected'],
            rows: [
              ['`restock(items[1], 12).stock`, then `items[1].stock`', '`12 0`'],
              ['`restock(items[1], 12).sku`', '`M1`'],
              [
                '`addLabel(items[0], "sale").labels`, then `items[0].labels`',
                "`[ 'food', 'bulk', 'sale' ]` then `[ 'food', 'bulk' ]`",
              ],
              ['`addLabel(items[0], "sale").sku`', '`S1`'],
              ['New list length, old list length, `newList === items`', '`6 5 false`'],
              ['Task 4', '`250`'],
              ['Task 5', "`[ 'food', 'bulk', 'food', 'hot' ]`"],
            ],
          },
          {
            type: 'paragraph',
            text: 'Look at the `.sku` tests. They prove that your copy keeps the other keys.',
          },

          { type: 'heading', text: 'H. Stage 5: Rest' },
          { type: 'paragraph', text: 'Use cards 9 and 10. Make two arrays first:' },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const stocks = items.map(item => item.stock);',
              'const prices = items.map(item => item.price);'
            ),
          },
          {
            type: 'list',
            ordered: false,
            items: [
              '`sumAll(...numbers)` adds any count of numbers.',
              '`average(label, ...numbers)` returns text like `Price: 159.00`. With no numbers, it returns `Sales: 0.00` for the label `"Sales"`. This must work for any label.',
              '`cheapest(...prices)` returns the lowest price. With no arguments, it returns `null`.',
              '`withoutPhone(item)` returns a copy of the item without `supplier.phone`. Use rest in destructuring. Do not use `delete`.',
            ],
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`sumAll(...stocks)`', '`83`'],
              ['`sumAll()`', '`0`'],
              ['`sumAll(7)`', '`7`'],
              ['`average("Price", ...prices)`', '`Price: 159.00`'],
              ['`average("Sales")`', '`Sales: 0.00`'],
              ['`cheapest(...prices)`', '`95`'],
              ['`cheapest()`', '`null`'],
              ['`withoutPhone(items[4]).supplier`', "`{ name: 'Kenbro' }`"],
              ['`withoutPhone(items[4]).sku`', '`B1`'],
              ['`"phone" in items[4].supplier`', '`true`'],
            ],
          },

          { type: 'heading', text: 'I. Stage 6: Modules' },
          {
            type: 'paragraph',
            text: 'Make three files. Use the `.mjs` ending and run them.',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              '`shop.mjs` holds `items`. It uses a default export.',
              '`tools.mjs` holds `sumAll`, `average` and `cheapest`. It uses named exports. It must not print anything and must not import `items`.',
              '`main.mjs` imports from both files. It prints `sumAll(...stocks)`, `average("Price", ...prices)` and `cheapest(...prices)`.',
            ],
          },
          { type: 'paragraph', text: 'Run it with `node main.mjs`. Expected print:' },
          { type: 'code', language: 'text', code: code('83', 'Price: 159.00', '95') },
          { type: 'paragraph', text: 'Then answer these on paper:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'In `main.mjs`, you write `import stockList from "./shop.mjs";`. Does this work? Why?',
              'You write `import { Average } from "./tools.mjs";`. What happens? Why?',
              'You write `export const cheapest` in `tools.mjs`, but you forget `export` on `sumAll`. What happens when `main.mjs` imports `sumAll`?',
              'You put `console.log("loaded")` in `tools.mjs`. What happens when `main.mjs` imports it?',
            ],
          },

          { type: 'heading', text: 'J. Stage 7: Predict the output' },
          {
            type: 'paragraph',
            text: 'Answer on paper. Give a reason for each. Write exactly what `console.log` prints.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// A',
              'const [x, y = 5, z = 7] = [1, null];',
              'console.log(x, y, z);',
              '',
              '// B',
              'const { a, ...r } = { a: 1, b: 2 };',
              'console.log(r, a);',
              '',
              '// C',
              'const o = { n: { v: 1 } };',
              'const c = { ...o };',
              'c.n.v = 99;',
              'console.log(o.n.v);',
              '',
              '// D',
              'const h = (p, q, ...r) => r;',
              'console.log(h(1), h(1, 2, 3, 4));',
              '',
              '// E',
              'const { price: cost } = { price: 5 };',
              'console.log(price);'
            ),
          },

          { type: 'heading', text: 'K. Stage 8: Checks' },
          {
            type: 'paragraph',
            text: 'Write these checks yourself. Each check prints `true` or `false`. Each check must be able to fail.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Regression for `restock`: after the call, `items[1].stock` is still 0. Save the value before the call. Also check that the copy keeps `sku`, `supplier` and `labels`.',
              '`addItem`: the new list is longer by one, the old list has the same length, and the two lists are not the same object.',
              '`withoutPhone`: the new supplier has no `phone`, and the original supplier still has `phone`.',
              'Two routes: `sumAll(...stocks)` equals the stock total from `reduce`.',
              'Edge cases: `average("Sales")` gives `"Sales: 0.00"` and `cheapest()` gives `null`.',
            ],
          },

          { type: 'heading', text: 'L. Write in your own words' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Both spread and rest use `...`. How do you know which one you see in a line?',
              'Spread copies only one level. Give one example of a problem that this causes.',
              'What is the difference between a named export and a default export? How does the import line change?',
            ],
          },

          { type: 'heading', text: 'M. Method' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Do Stage 7 and the Stage 6 questions on paper first.',
              'Build one stage at a time. Run it before the next stage.',
              'For each stage, write the card number in a comment before the code.',
              'Test the edge cases: a missing discount, an empty `sumAll()`, an empty `average("Sales")`.',
              'After a rename, search for the old name.',
            ],
          },

          { type: 'heading', text: 'N. Send for review' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Stage 6 and Stage 7 answers with reasons, written before you run the code.',
              'Your three sentences.',
              'Your code, including all module files.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },
    ],
  },

  keyTakeaways: [
    'Array destructuring extracts values by position. Object destructuring extracts values by property name.',
    'Use `:` to rename a destructured property. Use `=` to give a default. A default works only for `undefined`.',
    'Spread (`...`) expands an array or object. Rest (`...`) collects values. Spread takes things out. Rest gathers things together.',
    'Spread makes a shallow copy. Nested objects and arrays are still shared.',
    'In an object spread, the last duplicate key wins.',
    'A rest parameter must be the last parameter.',
    'A module is a file that exports code for other files. Use `export` and `import`.',
    'Named imports need `{}`. A default import does not.',
    'Browsers need `type="module"`. Node.js needs `"type": "module"` in `package.json`, or the `.mjs` ending.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node duka.js`. For module files, use the `.mjs` ending. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: Destructuring assignment',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment',
      description: 'The official guide to array and object destructuring.',
    },
    {
      label: 'MDN: Spread syntax',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax',
      description: 'How spread works with arrays, objects and function calls.',
    },
    {
      label: 'MDN: Rest parameters',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters',
      description: 'How a function collects many arguments.',
    },
    {
      label: 'MDN: JavaScript modules',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules',
      description: 'A guide to import, export and ES modules.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%202%20Day%204%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 2, day: 3 },
  next: { week: 2, day: 5 },
}