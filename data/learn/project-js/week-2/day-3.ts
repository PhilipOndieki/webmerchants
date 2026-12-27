// Project JS, Week 2, Day 3: Advanced Array Methods in JavaScript

import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week2Day3: LessonDay = {
  course: 'project-js',
  week: 2,
  day: 3,
  lessonNumber: 8,
  title: 'Advanced Array Methods',
  seoTitle: 'JavaScript Array Methods: map, filter, reduce, find, some, every | Project JS Week 2 Day 3',
  description:
    'Learn how to combine JavaScript array methods to process real application data. Covers map, filter, reduce, find, findIndex, some, every and method chaining with a property management example. Free lesson with a practice problem.',
  estimatedMinutes: 200,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Lesson 8 of Project JavaScript.',
    },
    {
      type: 'paragraph',
      text: 'Today you go beyond knowing how each array method works. You learn to combine them, so that you can process real application data with less code.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter.',
    },
  ],

  objectives: [
    'Use `map()` to transform data.',
    'Use `filter()` to select specific records.',
    'Use `reduce()` to calculate values from arrays.',
    'Use `find()` and `findIndex()` to locate records.',
    'Use `some()` and `every()` to check conditions.',
    'Chain several array methods together.',
    'Process arrays of objects, as you do in a real application.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'method-revision',
      part: 'Part 1',
      title: 'Array method revision',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'Before you go deeper, understand what each method is designed to do.',
        },
        {
          type: 'table',
          headers: ['Method', 'Main purpose', 'Returns'],
          rows: [
            ['`map()`', 'Transform every item', 'A new array'],
            ['`filter()`', 'Select the matching items', 'A new array'],
            ['`reduce()`', 'Combine items into one result', 'One accumulated result'],
            ['`find()`', 'Find the first matching item', 'The item, or `undefined`'],
            ['`findIndex()`', 'Find the position of a matching item', 'The index, or `-1`'],
            ['`some()`', 'Check if at least one item matches', 'A Boolean'],
            ['`every()`', 'Check if all items match', 'A Boolean'],
          ],
        },
        { type: 'paragraph', text: 'Now look at each one.' },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'map',
      part: 'Part 2',
      title: 'map(): transforming data',
      minutes: 20,
      blocks: [
        {
          type: 'paragraph',
          text: '`map()` takes every item in an array, does an operation on it and returns a new array.',
        },
        {
          type: 'paragraph',
          text: 'Imagine you have employee salaries and you want to increase each salary by 10%.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 45000, 60000, 75000];',
            '',
            'const increasedSalaries = salaries.map(salary => {',
            '    return salary * 1.10;',
            '});',
            '',
            'console.log(increasedSalaries);'
          ),
          output: '[ 33000, 49500.00000000001, 66000, 82500 ]',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'A small surprise',
          text: 'You may see `49500.00000000001` and not `49500`. Computers store decimal numbers in binary, so very small errors can appear. For money, round the result, for example with `Math.round()` or `toFixed(2)`.',
        },
        { type: 'paragraph', text: 'How does it work?' },
        {
          type: 'code',
          language: 'javascript',
          code: code('salaries.map(salary => {', '    return salary * 1.10;', '});'),
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`map()` goes through each salary.',
            '`salary` is the current item.',
            'The callback multiplies it by 1.10.',
            'The returned values make a new array.',
          ],
        },

        { type: 'heading', text: 'Working with objects' },
        { type: 'paragraph', text: 'In real applications, data usually comes as objects.' },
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
            'const salaryReport = employees.map(employee => {',
            '',
            '    return {',
            '        name: employee.name,',
            '        newSalary: employee.salary * 1.10',
            '    };',
            '',
            '});',
            '',
            'console.log(salaryReport);'
          ),
          output: code(
            '[',
            "  { name: 'Philip', newSalary: 66000 },",
            "  { name: 'Daniel', newSalary: 49500.00000000001 },",
            "  { name: 'Mary', newSalary: 77000 }",
            ']'
          ),
        },
        {
          type: 'paragraph',
          text: 'We made new objects that hold only the information we need. The original `employees` array does not change.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'When to use map()',
          text: 'Use `map()` when you want to transform existing data into a new structure.',
        },
      ],
    },

    // ───────────────────────── PART 3 ─────────────────────────
    {
      id: 'filter',
      part: 'Part 3',
      title: 'filter(): selecting specific data',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: '`filter()` makes a new array. The new array holds only the items that pass a condition.',
        },
        { type: 'paragraph', text: 'Imagine you want the employees who earn at least KSh 50,000.' },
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
            'const highEarners = employees.filter(employee => {',
            '',
            '    return employee.salary >= 50000;',
            '',
            '});',
            '',
            'console.log(highEarners);'
          ),
          output: "[ { name: 'Philip', salary: 60000 }, { name: 'Mary', salary: 70000 } ]",
        },
        { type: 'heading', text: 'Understanding the callback' },
        {
          type: 'code',
          language: 'javascript',
          code: 'employee => employee.salary >= 50000',
        },
        { type: 'paragraph', text: 'For every employee:' },
        {
          type: 'list',
          ordered: false,
          items: [
            'If the condition is `true`, the employee is included.',
            'If the condition is `false`, the employee is excluded.',
          ],
        },

        { type: 'heading', text: 'More practical examples' },
        { type: 'paragraph', text: 'These examples use employees that have a `department` property.' },
        { type: 'paragraph', text: 'Find the employees in the IT department:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", department: "IT", salary: 60000 },',
            '    { name: "Daniel", department: "Finance", salary: 45000 },',
            '    { name: "Mary", department: "IT", salary: 70000 },',
            '    { name: "John", department: "HR", salary: 35000 }',
            '];',
            '',
            'const itEmployees = employees.filter(employee =>',
            '    employee.department === "IT"',
            ');',
            '',
            'console.log(itEmployees);'
          ),
          output: code(
            '[',
            "  { name: 'Philip', department: 'IT', salary: 60000 },",
            "  { name: 'Mary', department: 'IT', salary: 70000 }",
            ']'
          ),
        },
        {
          type: 'paragraph',
          text: 'Find the employees whose salaries are between KSh 40,000 and KSh 70,000:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", department: "IT", salary: 60000 },',
            '    { name: "Daniel", department: "Finance", salary: 45000 },',
            '    { name: "Mary", department: "IT", salary: 70000 },',
            '    { name: "John", department: "HR", salary: 35000 }',
            '];',
            '',
            'const selectedEmployees = employees.filter(employee =>',
            '    employee.salary >= 40000 && employee.salary <= 70000',
            ');',
            '',
            'console.log(selectedEmployees);'
          ),
          output: code(
            '[',
            "  { name: 'Philip', department: 'IT', salary: 60000 },",
            "  { name: 'Daniel', department: 'Finance', salary: 45000 },",
            "  { name: 'Mary', department: 'IT', salary: 70000 }",
            ']'
          ),
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'When to use filter()',
          text: 'Use `filter()` when you want to take out the records that meet a condition.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'reduce',
      part: 'Part 4',
      title: 'reduce(): calculating a single result',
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
          text: '`reduce()` processes an array and builds one result from its items. It is very useful for calculations. Imagine you calculate the total payroll of a company.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 45000, 60000, 75000];',
            '',
            'const totalPayroll = salaries.reduce((total, salary) => {',
            '',
            '    return total + salary;',
            '',
            '}, 0);',
            '',
            'console.log(totalPayroll);'
          ),
          output: '210000',
        },

        { type: 'heading', text: 'Understanding the syntax' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'array.reduce((accumulator, currentValue) => {',
            '    return accumulator + currentValue;',
            '}, initialValue);'
          ),
        },
        { type: 'paragraph', text: 'There are three important parts:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`accumulator`: holds the result so far.',
            '`currentValue`: the item that `reduce()` is processing now.',
            '`initialValue`: the starting value of the accumulator.',
          ],
        },
        { type: 'paragraph', text: 'How the calculation happens, with a starting value of 0:' },
        {
          type: 'table',
          headers: ['Round', 'Accumulator', 'Current salary', 'New total'],
          rows: [
            ['1', '0', '30,000', '30,000'],
            ['2', '30,000', '45,000', '75,000'],
            ['3', '75,000', '60,000', '135,000'],
            ['4', '135,000', '75,000', '210,000'],
          ],
        },
        { type: 'paragraph', text: 'The final result is KSh 210,000.' },

        { type: 'heading', text: 'Using reduce with objects' },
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
            'const totalPayroll = employees.reduce((total, employee) => {',
            '',
            '    return total + employee.salary;',
            '',
            '}, 0);',
            '',
            'console.log(totalPayroll);'
          ),
          output: '175000',
        },

        { type: 'heading', text: 'Beyond addition' },
        { type: 'paragraph', text: 'You can use `reduce()` to group and count records.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const departments = ["IT", "HR", "IT", "Finance", "HR"];',
            '',
            'const departmentCount = departments.reduce((result, department) => {',
            '',
            '    result[department] = (result[department] || 0) + 1;',
            '',
            '    return result;',
            '',
            '}, {});',
            '',
            'console.log(departmentCount);'
          ),
          output: '{ IT: 2, HR: 2, Finance: 1 }',
        },
        {
          type: 'paragraph',
          text: 'Here the accumulator starts as an empty object `{}`. Each department becomes a property. The value of the property counts how many times the department appears.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'When to use reduce()',
          text: 'Use `reduce()` when you need totals, counts, grouped data or another accumulated result.',
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'find-findindex',
      part: 'Part 5',
      title: 'find() and findIndex(): locating records',
      minutes: 15,
      blocks: [
        { type: 'heading', text: 'find(): finding a particular record' },
        {
          type: 'paragraph',
          text: '`find()` returns the first item that passes a condition. For example, find an employee by ID:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { id: 1, name: "Philip", salary: 60000 },',
            '    { id: 2, name: "Daniel", salary: 45000 },',
            '    { id: 3, name: "Mary", salary: 70000 }',
            '];',
            '',
            'const employee = employees.find(employee => employee.id === 2);',
            '',
            'console.log(employee);'
          ),
          output: "{ id: 2, name: 'Daniel', salary: 45000 }",
        },
        { type: 'paragraph', text: 'What if the employee does not exist?' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { id: 1, name: "Philip", salary: 60000 },',
            '    { id: 2, name: "Daniel", salary: 45000 },',
            '    { id: 3, name: "Mary", salary: 70000 }',
            '];',
            '',
            'const employee = employees.find(employee => employee.id === 10);',
            '',
            'console.log(employee);'
          ),
          output: 'undefined',
        },
        { type: 'paragraph', text: 'You can handle that case:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { id: 1, name: "Philip", salary: 60000 },',
            '    { id: 2, name: "Daniel", salary: 45000 },',
            '    { id: 3, name: "Mary", salary: 70000 }',
            '];',
            '',
            'const employee = employees.find(employee => employee.id === 10);',
            '',
            'if (employee) {',
            '    console.log(employee.name);',
            '} else {',
            '    console.log("Employee not found");',
            '}'
          ),
          output: 'Employee not found',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Important',
          text: '`find()` stops searching when it finds the first match.',
        },
        {
          type: 'paragraph',
          text: 'The `if (employee)` check works because `undefined` is a falsy value. JavaScript has exactly 8 falsy values:',
        },
        {
          type: 'table',
          headers: ['Value', 'Meaning'],
          rows: [
            ['`false`', 'Boolean false'],
            ['`0`', 'Zero'],
            ['`-0`', 'Negative zero'],
            ['`0n`', 'BigInt zero'],
            ['`""`', 'Empty string'],
            ['`null`', 'Intentionally empty value'],
            ['`undefined`', 'Value not assigned'],
            ['`NaN`', 'Not a Number'],
          ],
        },

        { type: 'heading', text: 'findIndex(): finding the position of a record' },
        {
          type: 'paragraph',
          text: '`find()` returns the matching item. `findIndex()` returns its position in the array.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { id: 1, name: "Philip" },',
            '    { id: 2, name: "Daniel" },',
            '    { id: 3, name: "Mary" }',
            '];',
            '',
            'const employeeIndex = employees.findIndex(employee =>',
            '    employee.id === 2',
            ');',
            '',
            'console.log(employeeIndex);'
          ),
          output: '1',
        },
        {
          type: 'paragraph',
          text: 'Remember, array indexes start at zero. If `findIndex()` finds no match, it returns `-1`.',
        },
        { type: 'paragraph', text: 'Why is this useful? Suppose you want to update the salary of an employee:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { id: 1, name: "Philip", salary: 60000 },',
            '    { id: 2, name: "Daniel", salary: 45000 },',
            '    { id: 3, name: "Mary", salary: 70000 }',
            '];',
            '',
            'const index = employees.findIndex(employee => employee.id === 2);',
            '',
            'if (index !== -1) {',
            '    employees[index].salary = 50000;',
            '}',
            '',
            'console.log(employees[1].salary);'
          ),
          output: '50000',
          caption: 'This is one way to find a record before you update it.',
        },
      ],
    },

    // ───────────────────────── PART 6 ─────────────────────────
    {
      id: 'some-every',
      part: 'Part 6',
      title: 'some() and every(): checking conditions',
      minutes: 10,
      blocks: [
        { type: 'heading', text: 'some(): at least one matches' },
        {
          type: 'paragraph',
          text: '`some()` checks if at least one item passes a condition. It returns `true` or `false`.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const salaries = [30000, 45000, 60000, 75000];',
            '',
            'const hasHighSalary = salaries.some(salary => salary >= 70000);',
            '',
            'console.log(hasHighSalary);'
          ),
          output: 'true',
        },
        {
          type: 'paragraph',
          text: 'Why? Because at least one salary is KSh 70,000 or more. Another example:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", hasPaid: true },',
            '    { name: "Daniel", hasPaid: false },',
            '    { name: "Mary", hasPaid: true }',
            '];',
            '',
            'const hasUnpaidEmployee = employees.some(employee =>',
            '    employee.hasPaid === false',
            ');',
            '',
            'console.log(hasUnpaidEmployee);'
          ),
          output: 'true',
        },
        {
          type: 'paragraph',
          text: 'In a property management application, this can check if any tenant has an outstanding payment.',
        },

        { type: 'heading', text: 'every(): all match' },
        {
          type: 'paragraph',
          text: '`every()` checks if every item passes a condition.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const examScores = [75, 80, 90, 85];',
            '',
            'const everyonePassed = examScores.every(score => score >= 50);',
            '',
            'console.log(everyonePassed);'
          ),
          output: 'true',
        },
        { type: 'paragraph', text: 'Every student scored at least 50. Now change one score:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const examScores = [75, 80, 40, 85];',
            '',
            'const everyonePassed = examScores.every(score => score >= 50);',
            '',
            'console.log(everyonePassed);'
          ),
          output: 'false',
        },
        { type: 'paragraph', text: 'One student did not meet the condition.' },

        { type: 'heading', text: 'The difference between some() and every()' },
        {
          type: 'table',
          headers: ['`some()`', '`every()`'],
          rows: [
            ['At least one must match.', 'All must match.'],
            ['Returns `true` if one matches.', 'Returns `true` only if all match.'],
            [
              'Useful to check if any record needs attention.',
              'Useful to check if all records meet a requirement.',
            ],
          ],
        },
      ],
    },

    // ───────────────────────── PART 7 ─────────────────────────
    {
      id: 'chaining',
      part: 'Part 7',
      title: 'Method chaining and practical application',
      minutes: 15,
      blocks: [
        { type: 'heading', text: 'Method chaining' },
        {
          type: 'paragraph',
          text: 'This is where the methods become very powerful. Method chaining means you call several methods one after another. Each method works on the result of the one before.',
        },
        { type: 'paragraph', text: 'Imagine you want to:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Select the IT employees.',
            'Increase their salaries by 10%.',
            'Calculate their total new payroll.',
          ],
        },
        { type: 'paragraph', text: 'You can do it like this:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employees = [',
            '    { name: "Philip", department: "IT", salary: 60000 },',
            '    { name: "Daniel", department: "Finance", salary: 45000 },',
            '    { name: "Mary", department: "IT", salary: 70000 },',
            '    { name: "John", department: "HR", salary: 35000 }',
            '];',
            '',
            'const totalITPayroll = employees',
            '',
            '    .filter(employee => employee.department === "IT")',
            '',
            '    .map(employee => employee.salary * 1.10)',
            '',
            '    .reduce((total, salary) => total + salary, 0);',
            '',
            'console.log(totalITPayroll);'
          ),
          output: '143000',
        },
        { type: 'paragraph', text: 'Break it down:' },
        {
          type: 'list',
          ordered: true,
          items: [
            '`filter()` keeps Philip and Mary.',
            '`map()` increases their salaries. The result is `[66000, 77000]`.',
            '`reduce()` adds the two salaries. The result is `143000`.',
          ],
        },
        {
          type: 'code',
          language: 'text',
          code: code(
            'Original employee array     4 employees',
            '        |',
            '    filter()                2 IT employees',
            '        |',
            '      map()                 [66000, 77000]',
            '        |',
            '    reduce()                KSh 143,000  (total IT payroll)'
          ),
          caption: 'The flow of the chain.',
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'A useful rule',
          text: 'The output of one method becomes the input of the next method.',
        },

        { type: 'heading', text: 'Practical application: property management system' },
        {
          type: 'paragraph',
          text: 'Now connect this to a real application. Imagine you build a property management system that holds tenant records.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const tenants = [',
            '    { name: "Philip", house: "A01", rent: 25000, paid: true },',
            '    { name: "Daniel", house: "A02", rent: 30000, paid: false },',
            '    { name: "Mary", house: "B01", rent: 28000, paid: true },',
            '    { name: "John", house: "B02", rent: 22000, paid: false },',
            '    { name: "Sarah", house: "C01", rent: 35000, paid: true }',
            '];'
          ),
        },
        { type: 'paragraph', text: 'Think about what the application needs to do. Use the `tenants` array above for each one.' },
        { type: 'heading', text: 'A. Get all the tenants who have not paid' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const unpaidTenants = tenants.filter(tenant => !tenant.paid);',
        },
        { type: 'heading', text: 'B. Calculate the expected monthly rent' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const expectedRent = tenants.reduce((total, tenant) => {',
            '',
            '    return total + tenant.rent;',
            '',
            '}, 0);'
          ),
        },
        { type: 'heading', text: 'C. Find a particular tenant' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const tenant = tenants.find(tenant => tenant.house === "B01");',
        },
        { type: 'heading', text: 'D. Check if any tenant has outstanding rent' },
        {
          type: 'code',
          language: 'javascript',
          code: 'const hasArrears = tenants.some(tenant => !tenant.paid);',
        },
        { type: 'heading', text: 'E. Calculate the rent collected from tenants who paid' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const collectedRent = tenants',
            '',
            '    .filter(tenant => tenant.paid)',
            '',
            '    .reduce((total, tenant) => total + tenant.rent, 0);'
          ),
        },
        {
          type: 'paragraph',
          text: 'This is how array methods turn raw application data into useful business information.',
        },

        { type: 'heading', text: 'Important considerations' },
        { type: 'paragraph', text: 'Remember these points when you use these methods in production applications:' },
        {
          type: 'list',
          ordered: false,
          items: [
            '`map()` and `filter()` create new arrays. They do not make deep copies of the objects inside.',
            '`map()` should normally transform data. It should not do unrelated side effects.',
            '`forEach()` is useful for side effects, such as logging or calling a function for each item.',
            '`reduce()` is powerful. But do not use it when a simpler method makes the code easier to understand.',
            '`find()` returns only the first matching item.',
            '`some()` and `every()` stop checking as soon as their result is known.',
          ],
        },

        { type: 'heading', text: 'Lesson summary: the seven methods' },
        {
          type: 'table',
          headers: ['Method', 'Remember it as'],
          rows: [
            ['`map()`', 'Transform'],
            ['`filter()`', 'Select'],
            ['`reduce()`', 'Accumulate'],
            ['`find()`', 'Locate'],
            ['`findIndex()`', 'Locate the position'],
            ['`some()`', 'At least one'],
            ['`every()`', 'All'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'The bigger picture',
          text: 'These methods let you process, organise, search and calculate application data. You do not need to write the same loop again and again.',
        },

        { type: 'heading', text: 'What comes next?' },
        {
          type: 'paragraph',
          text: 'Week 2, Day 4: Destructuring, Spread, Rest and Modules. We cover:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Array destructuring.',
            'Object destructuring.',
            'The spread operator (`...`).',
            'Rest parameters (`...`).',
            'JavaScript modules.',
            '`import` and `export`.',
            'Organising code into separate files.',
          ],
        },
        {
          type: 'paragraph',
          text: 'These ideas are very important when you start to build larger applications with React and Node.js.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 8',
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
        text: 'When your program works, send your code as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. Write your name, "Week 2 Day 3", the output that you got and the part you are not sure about. You get feedback on what to improve.',
      },
    ],
    exercises: [
      {
        id: 'w2d3-e1',
        number: 1,
        title: 'Practical scenario: matatu SACCO vehicle tracker',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'A matatu SACCO tracks its vehicles. This problem uses all seven methods, and chaining.',
          },

          { type: 'heading', text: 'A. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Put `"use strict";` on line 1.',
              'Use arrow functions. Use `const` and `===`.',
              'Use no `for` or `while` loops.',
              'Do not change the original array.',
              'Use the method that fits the job. Do not use `reduce` when `filter` or `find` is enough. Do not use `forEach` to build a new array.',
              'A callback parameter must not share a name with an outer variable.',
              'Store each answer in the variable with the given name.',
              'Print each answer with a label.',
              'Write the paper parts before you run the code.',
            ],
          },

          { type: 'heading', text: 'B. Data' },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'const vehicles = [',
              '    { id: 1, plate: "KDA 101A", route: "Thika", driver: "Wanjiru", trips: 8, collected: 24000, needsService: false },',
              '    { id: 2, plate: "KDB 202B", route: "Kikuyu", driver: "Otieno", trips: 6, collected: 15000, needsService: true },',
              '    { id: 3, plate: "KDC 303C", route: "Thika", driver: "Kamau", trips: 9, collected: 30600, needsService: false },',
              '    { id: 4, plate: "KDD 404D", route: "Ngong", driver: "Achieng", trips: 0, collected: 0, needsService: true },',
              '    { id: 5, plate: "KDE 505E", route: "Kikuyu", driver: "Mwangi", trips: 7, collected: 19600, needsService: false },',
              '    { id: 6, plate: "KDF 606F", route: "Ngong", driver: "Njeri", trips: 5, collected: 11000, needsService: false },',
              '];'
            ),
          },

          { type: 'heading', text: 'C. Part 1: map' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`plates`: an array with all the plates.',
              '`summaries`: an array of new objects. Each has `plate` and `avgPerTrip`. The average is `collected / trips`. For a vehicle with 0 trips, the average is 0.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Expected `avgPerTrip` values, in order: 3000, 2500, 3400, 0, 2800, 2200.',
          },

          { type: 'heading', text: 'D. Part 2: filter' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`activeVehicles`: the vehicles with more than 0 trips.',
              '`serviceList`: the vehicles that need service.',
              'One chain: the Kikuyu vehicles with 7 trips or more.',
            ],
          },
          {
            type: 'table',
            headers: ['Result', 'Expected'],
            rows: [
              ['`activeVehicles.length`', '5'],
              ['ids in `serviceList`', '2, 4'],
              ['ids in the chain', '5'],
            ],
          },

          { type: 'heading', text: 'E. Part 3: reduce' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`totalCollected` and `totalTrips`.',
              '`collectedByRoute`: an object that holds the total collected for each route. The accumulator starts as `{}`. Use the route name as the key. Use `(result[key] || 0)` as in the lesson.',
              '`topVehicle`: the whole vehicle object with the largest `collected`. `reduce` must return the object.',
            ],
          },
          {
            type: 'table',
            headers: ['Result', 'Expected'],
            rows: [
              ['`totalCollected`', '100200'],
              ['`totalTrips`', '35'],
              ['`collectedByRoute`', '{ Thika: 54600, Kikuyu: 34600, Ngong: 11000 }'],
              ['`topVehicle.id`', '3'],
            ],
          },

          { type: 'heading', text: 'F. Part 4: find and findIndex' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`find`: the vehicle with the plate `KDC 303C`. Expected id: 3.',
              '`find` with the plate `KZZ 999Z`. The result is `undefined`. Use an `if` and `else` to print `Vehicle not found`.',
              '`findIndex`: the position of the driver Achieng. Expected: 3.',
              '`findIndex` for the driver Nobody. Expected: -1.',
            ],
          },

          { type: 'heading', text: 'G. Part 5: some and every' },
          {
            type: 'table',
            headers: ['Question', 'Method', 'Expected'],
            rows: [
              ['Does any vehicle need service?', '`some`', 'true'],
              ['Does every vehicle have trips above 0?', '`every`', 'false'],
              ['Is every `collected` value 0 or more?', '`every`', 'true'],
              ['Did any vehicle collect more than 40000?', '`some`', 'false'],
            ],
          },

          { type: 'heading', text: 'H. Part 6: one chain with three methods' },
          {
            type: 'paragraph',
            text: 'The SACCO takes a levy of 10% of `collected` from each vehicle that does not need service and has trips above 0. Write one chain that uses `filter`, `map` and `reduce`. It gives the total levy.',
          },
          {
            type: 'paragraph',
            text: 'Use `collected / 10` for the levy of one vehicle. Work out the answer on paper first. It is a whole number.',
          },

          { type: 'heading', text: 'I. Part 7: checks' },
          {
            type: 'paragraph',
            text: 'No expected values are given. Work them out by hand from the data first. Then compare. Label each check. Print `true` or `false`.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Check 1: the three route totals added together equal `totalCollected`. Read the three values from `collectedByRoute`.',
              'Check 2: the number of vehicles with trips above 0, plus the number with 0 trips, equals `vehicles.length`.',
              'Check 3: the original data did not change. `vehicles.length` is still 6 and `vehicles[0].collected` is still 24000. Then change `summaries[0].plate` to a different text. Check that `vehicles[0].plate` is still `"KDA 101A"`. This shows that `map` built new objects.',
              'Check 4: `every` and `some` agree. `vehicles.every(v => v.trips > 0)` must equal `!vehicles.some(v => v.trips === 0)`.',
            ],
          },

          { type: 'heading', text: 'J. Part 8: predict the output' },
          {
            type: 'paragraph',
            text: 'Answer on paper before you run it. Give a reason for each.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// A',
              'console.log([1, 2, 3].some(n => n > 5));',
              'console.log([].some(n => true));',
              'console.log([].every(n => false));'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// B',
              'console.log([5, 10].findIndex(n => n > 100));',
              'console.log([5, 10].find(n => n > 100));'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// C',
              'console.log([7].reduce((total, n) => total + n));',
              'console.log([].reduce((total, n) => total + n));'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// D',
              'const arr = [{ a: 1 }];',
              'const copy = arr.map(o => o);',
              'copy[0].a = 99;',
              'console.log(arr[0].a);'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// E',
              'const names = ["Ann", "Ben"];',
              'const index = names.findIndex(n => n === "Ann");',
              '',
              'if (index) {',
              '    console.log("found");',
              '} else {',
              '    console.log("not found");',
              '}'
            ),
          },
          {
            type: 'paragraph',
            text: 'For E, say what is wrong with the code. How would you fix it?',
          },

          { type: 'heading', text: 'K. Write in your own words' },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is the difference between `find` and `filter`?',
              'What is the difference between `some` and `every`? Give one example of when you would use each.',
              'Why is `reduce` not always the best choice?',
            ],
          },

          { type: 'heading', text: 'L. Method' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Do Part 8 first, on paper.',
              'Build one part at a time. Run it before the next part.',
              'For each part, write down the method before you write the code. Say why that method fits.',
              'After a rename, search for the old name.',
            ],
          },

          { type: 'heading', text: 'M. Send us for review' },
          { type: 'paragraph', text: 'Send these three things:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Your Part 7 hand answers, written before you run the code.',
              'Your Part 8 answers with reasons, and your three sentences.',
              'Your code.',
            ],
          },
        ],
        hints: [],
        solution: [],
      },
    ],
  },

  keyTakeaways: [
    '`map()` transforms every item and returns a new array. `filter()` keeps the matching items and returns a new array.',
    '`reduce()` combines all items into one result. You must give it a starting value.',
    '`find()` returns the first matching item, or `undefined`. `findIndex()` returns its position, or `-1`.',
    '`some()` checks if at least one item matches. `every()` checks if all items match. Both return a Boolean.',
    'Method chaining sends the output of one method into the next method.',
    '`map()` and `filter()` do not deep-copy the objects inside the array.',
    'Use the simplest method that fits the job. Do not use `reduce()` when `filter()` or `find()` is enough.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node vehicles.js`. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: map()',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
      description: 'The official reference for map.',
    },
    {
      label: 'MDN: filter()',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter',
      description: 'The official reference for filter.',
    },
    {
      label: 'MDN: reduce()',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce',
      description: 'The official reference for reduce.',
    },
    {
      label: 'MDN: some()',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some',
      description: 'The official reference for some.',
    },
    {
      label: 'MDN: every()',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every',
      description: 'The official reference for every.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%202%20Day%203%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 2, day: 2 },
  next: { week: 2, day: 4 },
}