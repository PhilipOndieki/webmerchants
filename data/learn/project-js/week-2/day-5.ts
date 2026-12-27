// data/learn/project-js/week-2/day-5.ts
// Project JS, Week 2, Day 5: Asynchronous JavaScript

import type { LessonDay } from '@/types/learn'

// Joins lines of code with new lines. This keeps the code readable in this file
// and avoids escaping backticks inside template literal examples.
const code = (...lines: string[]): string => lines.join('\n')

export const week2Day5: LessonDay = {
  course: 'project-js',
  week: 2,
  day: 5,
  lessonNumber: 10,
  title: 'Asynchronous JavaScript',
  seoTitle: 'Asynchronous JavaScript: Promises, async/await and fetch Explained | Project JS Week 2 Day 5',
  description:
    'Learn synchronous and asynchronous JavaScript, the event loop, callbacks, Promises, async and await, try...catch and the fetch API. Free lesson with a practice problem.',
  estimatedMinutes: 150,

  intro: [
    {
      type: 'paragraph',
      text: 'Welcome to Lesson 10 of Project JavaScript. This is the final lesson of Week 2.',
    },
    {
      type: 'paragraph',
      text: 'Today we move into one of the most important parts of JavaScript: asynchronous programming.',
    },
    {
      type: 'paragraph',
      text: 'Think about a real application. When a user logs in, your application may need to:',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Send the login details to a server.',
        'Wait for the server to verify them.',
        'Receive a response.',
        'Show the correct page.',
      ],
    },
    {
      type: 'paragraph',
      text: 'The application must not freeze while it waits for the server. This is where asynchronous JavaScript becomes important.',
    },
    {
      type: 'callout',
      variant: 'note',
      title: 'Before you start',
      text: 'Type every example yourself. Run it. Change one value and run it again. Predict the result before you press Enter.',
    },
  ],

  objectives: [
    'Explain the difference between synchronous and asynchronous code.',
    'Explain the call stack, the queues and the event loop.',
    'Use callbacks in asynchronous operations.',
    'Create and use Promises with `.then()`, `.catch()` and `.finally()`.',
    'Chain Promises.',
    'Use `async` and `await`.',
    'Handle errors with `try...catch`.',
    'Make an API request with `fetch()`.',
  ],

  sections: [
    // ───────────────────────── PART 1 ─────────────────────────
    {
      id: 'sync-vs-async',
      part: 'Part 1',
      title: 'Synchronous and asynchronous JavaScript',
      minutes: 15,
      blocks: [
        { type: 'heading', text: 'A. Synchronous JavaScript' },
        {
          type: 'paragraph',
          text: 'Synchronous code runs one operation at a time, in order.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code('console.log("First");', '', 'console.log("Second");', '', 'console.log("Third");'),
          output: 'First\nSecond\nThird',
        },
        {
          type: 'paragraph',
          text: 'JavaScript runs the first statement, completes it, then moves to the second. Think of a queue. Each person is served before the next one.',
        },

        { type: 'heading', text: 'B. Asynchronous JavaScript' },
        {
          type: 'paragraph',
          text: 'Asynchronous operations let JavaScript continue with other work while it waits for an operation to complete.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'console.log("First");',
            '',
            'setTimeout(() => {',
            '    console.log("Second");',
            '}, 2000);',
            '',
            'console.log("Third");'
          ),
          output: 'First\nThird\nSecond',
        },
        { type: 'paragraph', text: 'Why?' },
        {
          type: 'list',
          ordered: true,
          items: [
            'JavaScript prints `First`.',
            'It schedules the callback inside `setTimeout`.',
            'It continues and prints `Third`.',
            'After the timer ends, the callback can run.',
            'JavaScript runs the callback and prints `Second`.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Timers are not exact',
          text: '`setTimeout` does not promise that the callback runs at exactly 2 seconds. It means that the callback cannot run before the delay. It may run later, if other work is still running.',
        },

        { type: 'heading', text: 'The difference' },
        {
          type: 'table',
          headers: ['Synchronous', 'Asynchronous'],
          rows: [
            ['Runs in sequence.', 'Allows other work while it waits.'],
            ['Each operation completes before the next one.', 'Some operations complete later.'],
            ['Can block the work after it.', 'Helps to avoid blocking while it waits.'],
            ['Example: basic calculations.', 'Example: API requests.'],
          ],
        },
      ],
    },

    // ───────────────────────── PART 2 ─────────────────────────
    {
      id: 'event-loop',
      part: 'Part 2',
      title: 'The call stack, the queues and the event loop',
      minutes: 30,
      blocks: [
        { type: 'paragraph', text: 'This is where things become interesting. You may ask:' },
        {
          type: 'callout',
          variant: 'note',
          text: 'If JavaScript runs one thing at a time, how does it handle many operations without waiting for each one?',
        },
        {
          type: 'paragraph',
          text: 'The answer is the event loop and the JavaScript runtime. The main thread of JavaScript is generally single-threaded. But the browser or Node.js runtime provides tools for operations such as timers and network requests. Look at the main parts.',
        },

        { type: 'heading', text: 'A. Call stack' },
        { type: 'paragraph', text: 'The call stack keeps track of the functions that are running now.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function first() {',
            '    console.log("First function");',
            '}',
            '',
            'function second() {',
            '    first();',
            '    console.log("Second function");',
            '}',
            '',
            'second();'
          ),
          output: 'First function\nSecond function',
        },
        { type: 'paragraph', text: 'What happens:' },
        {
          type: 'list',
          ordered: true,
          items: [
            '`second()` enters the call stack.',
            '`first()` enters the call stack.',
            '`first()` runs.',
            '`first()` leaves the stack.',
            '`second()` continues and runs.',
            '`second()` leaves the stack.',
          ],
        },

        { type: 'heading', text: 'B. Runtime APIs' },
        {
          type: 'paragraph',
          text: 'The browser or Node.js runtime handles some operations outside the ordinary call stack. Examples:',
        },
        {
          type: 'list',
          ordered: false,
          items: [
            'Timers, such as `setTimeout`.',
            'Network requests, such as `fetch`.',
            'Browser events, such as clicks.',
          ],
        },

        { type: 'heading', text: 'C. Callback queue (task queue)' },
        {
          type: 'paragraph',
          text: 'When some asynchronous operations are ready, their callbacks go into the task queue. A callback does not run at once. It waits until the call stack is clear and the event loop schedules it.',
        },

        { type: 'heading', text: 'D. Microtask queue' },
        {
          type: 'paragraph',
          text: 'Promises use a microtask queue for handlers such as `.then()` and `.catch()`. When the current JavaScript run finishes, the microtasks run before the next ordinary task from the task queue.',
        },

        { type: 'heading', text: 'E. Event loop' },
        { type: 'paragraph', text: 'The event loop coordinates this process. A simple sequence:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'JavaScript runs code on the call stack.',
            'The runtime handles the asynchronous operations.',
            'When they are ready, their callbacks go into a queue.',
            'The event loop checks if the call stack is clear.',
            'Microtasks run before the next task.',
            'The next task runs.',
          ],
        },

        { type: 'heading', text: 'See the order in code' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'console.log("First");',
            '',
            'setTimeout(() => {',
            '    console.log("Second");',
            '}, 0);',
            '',
            'Promise.resolve().then(() => {',
            '    console.log("Third");',
            '});',
            '',
            'console.log("Fourth");'
          ),
          output: 'First\nFourth\nThird\nSecond',
        },
        { type: 'paragraph', text: 'Why?' },
        {
          type: 'list',
          ordered: true,
          items: [
            '`First` runs at once.',
            'The timer callback goes in as a task.',
            'The Promise handler goes in as a microtask.',
            '`Fourth` runs at once.',
            'The microtask runs before the timer task.',
            'Last, the timer callback runs.',
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Remember',
          text: 'A timer with 0 milliseconds is still asynchronous. It does not mean "run now".',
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
      id: 'async-callbacks',
      part: 'Part 3',
      title: 'Asynchronous callbacks',
      minutes: 15,
      blocks: [
        {
          type: 'paragraph',
          text: 'You learned callbacks in Week 2, Day 2. Now connect them to asynchronous operations.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'console.log("Starting application");',
            '',
            'setTimeout(() => {',
            '    console.log("Loading employee records...");',
            '}, 2000);',
            '',
            'console.log("Application is running");'
          ),
          output: 'Starting application\nApplication is running\nLoading employee records...',
        },
        {
          type: 'paragraph',
          text: 'The callback runs later. Imagine an employee management application that loads employee records from a server. The application does not freeze while it waits. JavaScript continues with other work.',
        },
        {
          type: 'paragraph',
          text: 'But many nested callbacks are hard to manage. This is sometimes called callback hell.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'getEmployee(1, (employee) => {',
            '    getDepartment(employee.departmentId, (department) => {',
            '        getManager(department.managerId, (manager) => {',
            '            console.log(manager.name);',
            '        });',
            '    });',
            '});'
          ),
        },
        {
          type: 'paragraph',
          text: 'When the application grows, nested callbacks become hard to read and to maintain. Promises give a cleaner way.',
        },
      ],
    },

    // ───────────────────────── PART 4 ─────────────────────────
    {
      id: 'promises',
      part: 'Part 4',
      title: 'Promises and promise chaining',
      minutes: 30,
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          title: 'Promise',
          text: 'A Promise is a JavaScript object that represents the eventual result of an asynchronous operation. The operation can complete, fail or still be in progress.',
        },
        {
          type: 'table',
          headers: ['State', 'Meaning'],
          rows: [
            ['Pending', 'The operation is still running.'],
            ['Fulfilled', 'The operation completed successfully.'],
            ['Rejected', 'The operation failed.'],
          ],
        },

        { type: 'heading', text: 'Creating a Promise' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employeePromise = new Promise((resolve, reject) => {',
            '',
            '    const employeeFound = true;',
            '',
            '    if (employeeFound) {',
            '        resolve("Employee found");',
            '    } else {',
            '        reject("Employee not found");',
            '    }',
            '',
            '});'
          ),
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`new Promise()` creates a Promise object.',
            '`resolve()` says that the operation succeeded.',
            '`reject()` says that the operation failed.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The executor function runs at once when you create the Promise. The asynchronous work inside it decides when the Promise settles.',
        },

        { type: 'heading', text: 'Handling a Promise with .then()' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employeePromise = new Promise((resolve, reject) => {',
            '    const employeeFound = true;',
            '',
            '    if (employeeFound) {',
            '        resolve("Employee found");',
            '    } else {',
            '        reject("Employee not found");',
            '    }',
            '});',
            '',
            'employeePromise.then((result) => {',
            '    console.log(result);',
            '});'
          ),
          output: 'Employee found',
        },
        { type: 'paragraph', text: 'If the Promise is fulfilled, `.then()` receives its result.' },

        { type: 'heading', text: 'Handling errors with .catch()' },
        { type: 'paragraph', text: 'Change the condition:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employeePromise = new Promise((resolve, reject) => {',
            '',
            '    const employeeFound = false;',
            '',
            '    if (employeeFound) {',
            '        resolve("Employee found");',
            '    } else {',
            '        reject("Employee not found");',
            '    }',
            '',
            '});',
            '',
            'employeePromise',
            '    .then((result) => {',
            '        console.log(result);',
            '    })',
            '    .catch((error) => {',
            '        console.log(error);',
            '    });'
          ),
          output: 'Employee not found',
        },
        {
          type: 'paragraph',
          text: '`.catch()` handles a rejected Promise. It also handles an error that was thrown earlier in the Promise chain.',
        },

        { type: 'heading', text: 'Understanding .finally()' },
        {
          type: 'paragraph',
          text: '`.finally()` runs whether the Promise succeeds or fails.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'const employeePromise = Promise.reject("Employee not found");',
            '',
            'employeePromise',
            '    .then((result) => {',
            '        console.log(result);',
            '    })',
            '    .catch((error) => {',
            '        console.log(error);',
            '    })',
            '    .finally(() => {',
            '        console.log("Operation completed");',
            '    });'
          ),
          output: 'Employee not found\nOperation completed',
        },
        {
          type: 'paragraph',
          text: 'Use it to clean up, or to end a loading state.',
        },

        { type: 'heading', text: 'Promise chaining' },
        { type: 'paragraph', text: 'One of the most useful features of Promises is chaining.' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'Promise.resolve(1000)',
            '',
            '    .then((salary) => {',
            '        return salary + 500;',
            '    })',
            '',
            '    .then((newSalary) => {',
            '        return newSalary * 2;',
            '    })',
            '',
            '    .then((result) => {',
            '        console.log(result);',
            '    })',
            '',
            '    .catch((error) => {',
            '        console.log(error);',
            '    });'
          ),
          output: '3000',
        },
        { type: 'paragraph', text: 'Follow the values:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'The start value is 1000.',
            'The first `.then()` adds 500 and gives 1500.',
            'The second `.then()` multiplies 1500 by 2.',
            'The final result is 3000.',
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Chaining rules',
          text: 'Every `.then()` returns a new Promise. A value that you return inside `.then()` goes to the next `.then()`. If an error is thrown, the chain jumps to the nearest `.catch()`.',
        },
      ],
    },

    // ───────────────────────── PART 5 ─────────────────────────
    {
      id: 'async-await',
      part: 'Part 5',
      title: 'async, await and try...catch',
      minutes: 25,
      blocks: [
        {
          type: 'paragraph',
          text: 'Promises are useful, but `.then()` chains can become hard to follow. JavaScript gives `async` and `await` to make asynchronous code easier to read.',
        },

        { type: 'heading', text: 'A. The async keyword' },
        {
          type: 'paragraph',
          text: 'When you put `async` before a function, that function always returns a Promise.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'async function greetEmployee() {',
            '    return "Welcome, Philip";',
            '}',
            '',
            'greetEmployee().then((message) => {',
            '    console.log(message);',
            '});'
          ),
          output: 'Welcome, Philip',
        },
        {
          type: 'paragraph',
          text: 'We returned an ordinary string. The async function wrapped it in a fulfilled Promise.',
        },

        { type: 'heading', text: 'B. The await keyword' },
        {
          type: 'paragraph',
          text: '`await` waits for a Promise to settle before the async function continues.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'function getEmployee() {',
            '    return new Promise((resolve) => {',
            '',
            '        setTimeout(() => {',
            '            resolve("Philip");',
            '        }, 2000);',
            '',
            '    });',
            '}',
            '',
            'async function displayEmployee() {',
            '',
            '    console.log("Loading employee...");',
            '',
            '    const employee = await getEmployee();',
            '',
            '    console.log(employee);',
            '',
            '    console.log("Finished loading");',
            '',
            '}',
            '',
            'displayEmployee();'
          ),
          output: 'Loading employee...\nPhilip\nFinished loading',
        },
        { type: 'paragraph', text: 'What happens:' },
        {
          type: 'list',
          ordered: true,
          items: [
            '`displayEmployee()` starts.',
            'It prints `Loading employee...`.',
            '`await` waits for `getEmployee()` to fulfil its Promise.',
            'The rest of the async function pauses.',
            'JavaScript can continue with other work.',
            'When the Promise is fulfilled, the function resumes.',
            'It prints the name of the employee.',
          ],
        },
        {
          type: 'callout',
          variant: 'rule',
          title: 'Important',
          text: '`await` pauses the async function. It does not pause the whole application or the main thread of JavaScript.',
        },

        { type: 'heading', text: 'C. Error handling with try...catch' },
        {
          type: 'paragraph',
          text: 'What happens when an asynchronous operation fails? We need a way to handle the error without breaking the rest of the flow.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'async function getEmployee() {',
            '',
            '    try {',
            '',
            '        const employee = await Promise.reject("Employee not found");',
            '',
            '        console.log(employee);',
            '',
            '    } catch (error) {',
            '',
            '        console.log("Error:", error);',
            '',
            '    }',
            '',
            '}',
            '',
            'getEmployee();'
          ),
          output: 'Error: Employee not found',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'try {',
            '    // Code that might fail',
            '}',
            'catch (error) {',
            '    // What to do if an error occurs',
            '}'
          ),
        },
        {
          type: 'paragraph',
          text: 'The `try` block holds code that may throw an error. The `catch` block handles that error. With async and await, this is very useful when you await a Promise that rejects.',
        },
      ],
    },

    // ───────────────────────── PART 6 ─────────────────────────
    {
      id: 'fetch-api',
      part: 'Part 6',
      title: 'The Fetch API',
      minutes: 25,
      blocks: [
        {
          type: 'paragraph',
          text: 'Now we connect JavaScript to real backend development. Imagine that you built an employee management application. The employee records are in a database. Your backend gives an API endpoint:',
        },
        { type: 'code', language: 'text', code: 'GET /api/employees' },
        {
          type: 'paragraph',
          text: 'Your frontend must request those records. This is where `fetch()` comes in. `fetch()` is a built-in JavaScript function that makes HTTP requests. It returns a Promise.',
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Internet needed',
          text: 'The examples in this part call a public practice API. Your computer needs an internet connection to run them. They run in the browser console, or in Node.js version 18 or newer.',
        },

        { type: 'heading', text: 'A. Your first API request' },
        {
          type: 'paragraph',
          text: 'We use a public practice API: `https://jsonplaceholder.typicode.com/users/1`',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'async function getUser() {',
            '',
            '    const response = await fetch(',
            '        "https://jsonplaceholder.typicode.com/users/1"',
            '    );',
            '',
            '    const user = await response.json();',
            '',
            '    console.log(user);',
            '',
            '}',
            '',
            'getUser();'
          ),
        },
        { type: 'paragraph', text: 'The API returns information about a sample user. Look at the important lines. First:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('const response = await fetch(', '    "https://jsonplaceholder.typicode.com/users/1"', ');'),
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '`fetch()` sends an HTTP request.',
            'The request goes to the URL that you give.',
            '`await` waits for the response.',
            '`response` holds the HTTP response information.',
          ],
        },
        { type: 'paragraph', text: 'Second:' },
        { type: 'code', language: 'javascript', code: 'const user = await response.json();' },
        {
          type: 'paragraph',
          text: 'The server sends data in JSON format. `response.json()` reads that response and converts it to a JavaScript value. It also returns a Promise. This is why we use `await` again. Third:',
        },
        { type: 'code', language: 'javascript', code: 'console.log(user);' },
        { type: 'paragraph', text: 'Now `user` is an ordinary JavaScript object. For example:' },
        {
          type: 'code',
          language: 'javascript',
          code: code('console.log(user.name);', 'console.log(user.email);', 'console.log(user.address.city);'),
        },

        { type: 'heading', text: 'B. Handle HTTP errors correctly' },
        {
          type: 'callout',
          variant: 'warning',
          title: 'fetch does not reject on 404 or 500',
          text: 'A response with an HTTP status such as 404 or 500 does not reject the Promise by itself. You must check if the response was successful with `response.ok`.',
        },
        { type: 'paragraph', text: 'The improved version:' },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'async function getUser() {',
            '',
            '    try {',
            '',
            '        const response = await fetch(',
            '            "https://jsonplaceholder.typicode.com/users/1"',
            '        );',
            '',
            '        if (!response.ok) {',
            '            throw new Error("Failed to retrieve user");',
            '        }',
            '',
            '        const user = await response.json();',
            '',
            '        console.log("Name:", user.name);',
            '        console.log("Email:", user.email);',
            '',
            '    } catch (error) {',
            '',
            '        console.log("Something went wrong:", error.message);',
            '',
            '    }',
            '',
            '}',
            '',
            'getUser();'
          ),
        },
        { type: 'paragraph', text: 'The output of this program is:' },
        { type: 'code', language: 'text', code: 'Name: Leanne Graham\nEmail: Sincere@april.biz' },
        {
          type: 'paragraph',
          text: 'Look at the new part:',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code('if (!response.ok) {', '    throw new Error("Failed to retrieve user");', '}'),
        },
        {
          type: 'paragraph',
          text: 'This makes sure that your application treats an unsuccessful HTTP response as an error.',
        },

        { type: 'heading', text: 'C. The API request flow' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Frontend JavaScript: the user asks for employee records.',
            'HTTP GET request goes to the backend API.',
            'Backend API: receives and processes the request.',
            'Database: the employee records are retrieved.',
            'JSON response goes back to the frontend.',
            'Frontend JavaScript: receives the data and shows the employees.',
          ],
        },
        {
          type: 'paragraph',
          text: 'This is the basic pattern that you use when you build full-stack applications with React, Express and a database.',
        },
      ],
    },

    // ───────────────────────── PART 7 ─────────────────────────
    {
      id: 'together-summary',
      part: 'Part 7',
      title: 'Putting it all together and summary',
      minutes: 10,
      blocks: [
        {
          type: 'paragraph',
          text: 'Combine `async`, `await`, `fetch`, `try...catch` and array methods. We want to get a list of users and show their names.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: code(
            'async function getEmployees() {',
            '',
            '    try {',
            '',
            '        console.log("Fetching employees...");',
            '',
            '        const response = await fetch(',
            '            "https://jsonplaceholder.typicode.com/users"',
            '        );',
            '',
            '        if (!response.ok) {',
            '            throw new Error("Unable to retrieve employees");',
            '        }',
            '',
            '        const employees = await response.json();',
            '',
            '        const employeeNames = employees.map((employee) => {',
            '            return employee.name;',
            '        });',
            '',
            '        console.log("Employees:", employeeNames);',
            '',
            '    } catch (error) {',
            '',
            '        console.log("Error:", error.message);',
            '',
            '    }',
            '',
            '}',
            '',
            'getEmployees();'
          ),
        },
        { type: 'paragraph', text: 'What did we use?' },
        {
          type: 'table',
          headers: ['Concept', 'Purpose'],
          rows: [
            ['`async`', 'Declares an asynchronous function.'],
            ['`await`', 'Waits for a Promise to settle.'],
            ['`fetch()`', 'Sends an HTTP request.'],
            ['`response.ok`', 'Checks for HTTP success.'],
            ['`response.json()`', 'Converts JSON into JavaScript data.'],
            ['`map()`', 'Extracts the employee names.'],
            ['`try...catch`', 'Handles errors.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'This is a realistic pattern that you will meet in professional JavaScript development.',
        },

        { type: 'heading', text: 'Important concepts to keep' },
        {
          type: 'table',
          headers: ['Concept', 'What it does'],
          rows: [
            ['Synchronous', 'Runs code in sequence.'],
            ['Asynchronous', 'Allows other work while it waits.'],
            ['Event loop', 'Coordinates the run of queued callbacks.'],
            ['Callback', 'A function that you pass to another function.'],
            ['Promise', 'Represents the eventual result of an operation.'],
            ['`.then()`', 'Handles fulfilled Promise results.'],
            ['`.catch()`', 'Handles a rejection and errors.'],
            ['`.finally()`', 'Runs after the Promise settles.'],
            ['`async`', 'Makes a function return a Promise.'],
            ['`await`', 'Waits for a Promise inside an async function.'],
            ['`fetch()`', 'Makes HTTP requests.'],
          ],
        },

        { type: 'heading', text: 'Week 2 completed' },
        {
          type: 'paragraph',
          text: 'You now know the foundations of JavaScript and some of its more advanced language features.',
        },
        { type: 'heading', text: 'What comes next?' },
        {
          type: 'paragraph',
          text: 'Week 3 is Browser JavaScript. We start to interact with real web pages. The first lesson is Week 3, Day 1: DOM Manipulation. We explore how JavaScript finds HTML elements, changes text and styles, creates elements and removes them.',
        },
      ],
    },
  ],

  practice: {
    part: 'Part 8',
    title: 'Practical assessment',
    minutes: 120,
    intro: [
      {
        type: 'paragraph',
        text: 'Now you prove what you learned. Write the program yourself, below the provided code.',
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
        text: 'When your program works, send your code as text on WhatsApp to +254 703 141 296, or email it to info@webmerchants.co.ke. Write your name, "Week 2 Day 5", the output that you got and the part you are not sure about. You get feedback on what to improve.',
      },
    ],
    exercises: [
      {
        id: 'w2d5-e1',
        number: 1,
        title: 'Day 5 Ladder: The Rent Lookup Desk',
        type: 'write-code',
        prompt: [
          {
            type: 'paragraph',
            text: 'Topics: synchronous and asynchronous code, the event loop, callbacks, Promises, chaining, async and await, try and catch, fetch. You build a lookup desk for a property office. The data arrives later, like data from a server. You must wait for it, handle failures and print clean results.',
          },
          {
            type: 'callout',
            variant: 'note',
            title: 'About Stage 7',
            text: 'Stage 7 uses the real internet. The expected values come from the public API. Check that your output matches. If it does not, tell us when you send your code.',
          },

          { type: 'heading', text: 'A. Pattern cards' },
          { type: 'paragraph', text: 'Keep this list open.' },
          {
            type: 'table',
            headers: ['Card', 'Pattern', 'Example'],
            rows: [
              ['1', 'Callback that runs later', '`setTimeout(() => { ... }, 50);`'],
              ['2', 'Make a Promise', '`new Promise((resolve, reject) => { ... })`'],
              ['3', 'Use a Promise', '`p.then(value => ...).catch(error => ...).finally(() => ...)`'],
              ['4', 'Chain: return the next value', '`.then(n => { return n + 1; })`'],
              ['5', 'async function', '`const f = async () => { ... };`'],
              ['6', 'Wait for a Promise', '`const value = await somePromise;`'],
              ['7', 'Catch an error with await', '`try { await ... } catch (error) { ... }`'],
              ['8', 'Check an HTTP response', '`if (!response.ok) { throw new Error(...); }`'],
            ],
          },
          { type: 'paragraph', text: 'Five rules to remember:' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`await` works only inside an async function.',
              'An async function always returns a Promise.',
              'A `.then()` must return a value for the next `.then()`.',
              '`.catch()` handles a rejection or an error that was thrown earlier in the chain.',
              '`fetch` does not reject on 404 or 500. Check `response.ok`.',
            ],
          },

          { type: 'heading', text: 'B. Setup: provided code' },
          {
            type: 'paragraph',
            text: 'Copy this into `lookup.js`. It is the "server". Do not change it. You write your code below it.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '"use strict";',
              '',
              'const tenants = [',
              '    { id: 1, name: "Wanjiru", unitId: "A1" },',
              '    { id: 2, name: "Otieno", unitId: "B2" },',
              '    { id: 3, name: "Kamau", unitId: "Z9" },',
              '];',
              '',
              'const units = [',
              '    { id: "A1", rent: 15000, paid: 15000 },',
              '    { id: "B2", rent: 12000, paid: 7000 },',
              '];',
              '',
              '// Promise version',
              'const getTenant = (id) => new Promise((resolve, reject) => {',
              '    setTimeout(() => {',
              '        const tenant = tenants.find(t => t.id === id);',
              '        tenant ? resolve(tenant) : reject(new Error(`Tenant ${id} not found`));',
              '    }, 50);',
              '});',
              '',
              'const getUnit = (unitId) => new Promise((resolve, reject) => {',
              '    setTimeout(() => {',
              '        const unit = units.find(u => u.id === unitId);',
              '        unit ? resolve(unit) : reject(new Error(`Unit ${unitId} not found`));',
              '    }, 50);',
              '});',
              '',
              '// Callback version. The callback gets (error, result).',
              'const getTenantCb = (id, callback) => {',
              '    setTimeout(() => {',
              '        const tenant = tenants.find(t => t.id === id);',
              '        tenant ? callback(null, tenant) : callback(new Error(`Tenant ${id} not found`));',
              '    }, 50);',
              '};',
              '',
              'const getUnitCb = (unitId, callback) => {',
              '    setTimeout(() => {',
              '        const unit = units.find(u => u.id === unitId);',
              '        unit ? callback(null, unit) : callback(new Error(`Unit ${unitId} not found`));',
              '    }, 50);',
              '};',
              '',
              '// A fake fetch. It never rejects. A bad address gives ok: false.',
              'const fakeFetch = (url) => new Promise((resolve) => {',
              '    setTimeout(() => {',
              '        if (url === "/api/tenants") {',
              '            resolve({ ok: true, status: 200, json: () => Promise.resolve(tenants) });',
              '        } else {',
              '            resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });',
              '        }',
              '    }, 50);',
              '});'
            ),
          },
          {
            type: 'paragraph',
            text: 'Tenant 3 (Kamau) has a unit `Z9` that does not exist. This is on purpose. It gives you a failure at the second step.',
          },

          { type: 'heading', text: 'C. Rules' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Do not change the provided code.',
              'Use `const` and `===`. End each line with `;`.',
              'Write the card number in a comment before each stage.',
              'Print exactly the text in the "Expected" column.',
              'A function that waits must be `async`, or return a Promise.',
            ],
          },

          { type: 'heading', text: 'D. Stage 1: Predict the order (sync vs async)' },
          { type: 'paragraph', text: 'Answer on paper first. Then run the code.' },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              'console.log("First");',
              '',
              'setTimeout(() => {',
              '    console.log("Second");',
              '}, 0);',
              '',
              'console.log("Third");'
            ),
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is the output?',
              'The delay is 0. Why is `Second` still last?',
              'Which part of the runtime holds the callback while the main code runs?',
            ],
          },
          { type: 'paragraph', text: 'Answer in this form:' },
          { type: 'code', language: 'text', code: code('Output: ...', 'Reason 2: ...', 'Reason 3: ...') },

          { type: 'heading', text: 'E. Stage 2: Callbacks (card 1)' },
          {
            type: 'paragraph',
            text: 'Write `showBalanceCb(id)`. Use the callback functions `getTenantCb` and `getUnitCb`. It does this:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Get the tenant.',
              'Then get the unit of the tenant.',
              'Print `Wanjiru owes 0`. The balance is `rent - paid`.',
              'If any step gives an error, print `Error:` and the error message. Then stop.',
            ],
          },
          { type: 'paragraph', text: 'Call it one id at a time.' },
          {
            type: 'table',
            headers: ['Call', 'Expected print'],
            rows: [
              ['`showBalanceCb(1)`', '`Wanjiru owes 0`'],
              ['`showBalanceCb(2)`', '`Otieno owes 5000`'],
              ['`showBalanceCb(3)`', '`Error: Unit Z9 not found`'],
              ['`showBalanceCb(9)`', '`Error: Tenant 9 not found`'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Look at the shape of your code. The second call is inside the first callback. This is the start of "callback hell". Stage 5 fixes it.',
          },
          {
            type: 'paragraph',
            text: 'Bonus question: if you call all four at the same time, in which order do the lines print? Why? Write a prediction first, then run it.',
          },

          { type: 'heading', text: 'F. Stage 3: Make and use a Promise (cards 2 and 3)' },
          {
            type: 'paragraph',
            text: 'Write `checkAmount(amount)`. It returns a new Promise. If `amount > 0`, it resolves with the text `Amount accepted: 5000` (with the real amount). Otherwise, it rejects with `new Error("Invalid amount")`.',
          },
          { type: 'paragraph', text: 'Call it with 5000 and with -1. Use `.then`, `.catch` and `.finally`.' },
          {
            type: 'list',
            ordered: false,
            items: [
              '`.then` prints the result.',
              '`.catch` prints `Error:` and the message.',
              '`.finally` prints `Done`.',
            ],
          },
          {
            type: 'table',
            headers: ['Call', 'Expected print'],
            rows: [
              ['`checkAmount(5000)`', '`Amount accepted: 5000` then `Done`'],
              ['`checkAmount(-1)`', '`Error: Invalid amount` then `Done`'],
            ],
          },
          { type: 'paragraph', text: 'Notice: `Done` prints in both cases.' },

          { type: 'heading', text: 'G. Stage 4: Chain (card 4)' },
          {
            type: 'paragraph',
            text: 'Write `chain(start)`. It starts with `Promise.resolve(start)` and has these steps:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              '`.then`: add a 10% fee. Use `n + n / 10`.',
              '`.then`: subtract 200.',
              '`.then`: if the value is more than 12000, throw `new Error("Over limit")`. Otherwise return the value.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Call it and print the result. Add a `.catch` that prints `Error:` and the message.',
          },
          {
            type: 'table',
            headers: ['Call', 'Expected print'],
            rows: [
              ['`chain(10000)`', '`Total: KES 10800`'],
              ['`chain(15000)`', '`Error: Over limit`'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Check each `.then`. It must return a value. If you forget `return`, the next step gets `undefined`.',
          },

          { type: 'heading', text: 'H. Stage 5: async and await (cards 5, 6 and 7)' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Write `getBalance(id)`. It is async. It uses `await` for `getTenant` and then `getUnit`. It returns `rent - paid`. Do not use `.then`.',
              'Write `showBalance(id)`. It is async. It uses `try`, `catch` and `finally`.',
              '`try`: wait for `getBalance(id)`. Print `Tenant 1 owes 0` (with the real id and balance).',
              '`catch`: print `Error:` and the message.',
              '`finally`: print `Lookup finished`.',
            ],
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`await getBalance(1)`', '`0`'],
              ['`await getBalance(2)`', '`5000`'],
              ['`showBalance(1)`', '`Tenant 1 owes 0` then `Lookup finished`'],
              ['`showBalance(2)`', '`Tenant 2 owes 5000` then `Lookup finished`'],
              ['`showBalance(3)`', '`Error: Unit Z9 not found` then `Lookup finished`'],
              ['`showBalance(9)`', '`Error: Tenant 9 not found` then `Lookup finished`'],
            ],
          },
          {
            type: 'paragraph',
            text: 'To run your calls in order, put them in one `async function main()` and call `main()` at the end. Use `await` before each call. If you call them without `await`, the lines mix.',
          },
          {
            type: 'paragraph',
            text: 'Compare Stage 2 with this stage. The same job is now flat.',
          },

          { type: 'heading', text: 'I. Stage 6: Check the response (card 8)' },
          {
            type: 'paragraph',
            text: 'Use `fakeFetch`. Write `loadTenantNames(url)`. It is async.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Wait for `fakeFetch(url)`.',
              'If `response.ok` is false, throw `new Error("Request failed with status 404")`. Use the real status in the text.',
              'Wait for `response.json()`.',
              'Return an array of tenant names. Use `map`.',
            ],
          },
          {
            type: 'table',
            headers: ['Call', 'Expected'],
            rows: [
              ['`await loadTenantNames("/api/tenants")`', "`[ 'Wanjiru', 'Otieno', 'Kamau' ]`"],
              ['`await loadTenantNames("/api/nope")`', 'throws `Request failed with status 404`'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Print the error with `try` and `catch`: `Error: Request failed with status 404`.',
          },
          {
            type: 'paragraph',
            text: 'Question: `fakeFetch` resolves with `ok: false`. It does not reject. What would happen if you skipped step 2?',
          },

          { type: 'heading', text: 'J. Stage 7: Real fetch (optional)' },
          {
            type: 'paragraph',
            text: 'This stage uses the internet. Use this address: `https://jsonplaceholder.typicode.com/users`.',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Write `getUserNames()`. It uses `fetch`, checks `response.ok`, and returns the names with `map`.',
              'Print the number of names. Expected: `10`.',
              'Print the first name. Expected: `Leanne Graham`.',
              'Write `getEmail(id)` for the address `.../users/1`. Expected for id 1: `Sincere@april.biz`.',
              'Call `getEmail(9999)`. This address gives a 404. Expected print: `Error: Failed to retrieve user`.',
            ],
          },

          { type: 'heading', text: 'K. Stage 8: Predict the output' },
          {
            type: 'paragraph',
            text: 'Answer on paper. Give a reason for each. Write exactly what `console.log` prints.',
          },
          {
            type: 'paragraph',
            text: 'Hint for A: Promise handlers run before timers. Code in an async function runs normally until the first `await`.',
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// A',
              'console.log("1");',
              'setTimeout(() => console.log("2"), 0);',
              'Promise.resolve().then(() => console.log("3"));',
              '(async () => {',
              '    console.log("4");',
              '    await null;',
              '    console.log("5");',
              '})();',
              'console.log("6");'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// B',
              'Promise.resolve(5)',
              '    .then(n => { n * 2; })',
              '    .then(result => console.log(result));'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code('// C', 'async function f() {', '    return 7;', '}', 'console.log(f());'),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// D',
              'Promise.reject(new Error("x"))',
              '    .then(() => console.log("a"))',
              '    .catch(e => console.log("b", e.message))',
              '    .then(() => console.log("c"));'
            ),
          },
          {
            type: 'code',
            language: 'javascript',
            code: code(
              '// E',
              'async function h() {',
              '    try {',
              '        const v = await Promise.reject("bad");',
              '        console.log("A");',
              '    } catch (e) {',
              '        console.log("caught", e);',
              '    } finally {',
              '        console.log("fin");',
              '    }',
              '    console.log("end");',
              '}',
              'h();'
            ),
          },

          { type: 'heading', text: 'L. Stage 9: Checks' },
          {
            type: 'paragraph',
            text: 'Write these checks yourself. Put them in `async function main()`. Use `await` for each. Each check prints `true` or `false`. Each check must be able to fail.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Values: `getBalance(1)` is 0 and `getBalance(2)` is 5000.',
              'First-step failure: `getBalance(9)` rejects with the message `Tenant 9 not found`.',
              'Second-step failure: `getBalance(3)` rejects with the message `Unit Z9 not found`.',
              'Response check: `loadTenantNames("/x")` rejects with `Request failed with status 404`. `loadTenantNames("/api/tenants")` gives 3 names.',
              'Two routes: `getBalance(1) + getBalance(2)` is 5000. Get the total in a different way, by adding `rent - paid` for the units `A1` and `B2` from the `units` array.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Hint for checks 2, 3 and 4: save the message in a variable. Set it to `null` before the call. If the function does not throw, the variable stays `null` and the check prints `false`. A check that cannot fail is useless.',
          },

          { type: 'heading', text: 'M. Write in your own words' },
          {
            type: 'list',
            ordered: true,
            items: [
              'What is the difference between synchronous and asynchronous code? Give one example of each.',
              'What does `await` pause? What does it not pause?',
              'A `fetch` call returns a 404 response. Why does the `catch` block not run, unless you throw an error yourself?',
            ],
          },

          { type: 'heading', text: 'N. Method' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Do Stage 1 and Stage 8 on paper first.',
              'Build one stage at a time. Run it before the next stage.',
              'Write down the order of events before you run: which line prints first, and why.',
              'Test the failures: a missing tenant, a missing unit, a bad address.',
              'After a rename, search for the old name.',
            ],
          },

          { type: 'heading', text: 'O. Send for review' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Stage 1 and Stage 8 answers with reasons, written before you run the code.',
              'Your three sentences.',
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
    'Synchronous code runs in order. Asynchronous code lets JavaScript do other work while it waits.',
    'The event loop moves queued callbacks onto the call stack when the stack is clear. Microtasks (Promise handlers) run before the next task (timer callbacks).',
    'A timer of 0 milliseconds is still asynchronous.',
    'A Promise is pending, fulfilled or rejected. Use `.then()`, `.catch()` and `.finally()`.',
    'Every `.then()` returns a new Promise. Return a value to pass it to the next `.then()`.',
    'An `async` function always returns a Promise. `await` pauses only that function, not the whole application.',
    '`await` works only inside an async function.',
    'Use `try...catch` to handle errors with `await`.',
    '`fetch()` returns a Promise. It does not reject on 404 or 500. Check `response.ok`.',
    '`response.json()` also returns a Promise. Use `await` again.',
  ],

  toolsNote:
    'Use the same tools as before. Write your code in Visual Studio Code. Run a file with Node.js in the terminal, for example `node lookup.js`. Stage 7 and the `fetch` examples need an internet connection and Node.js version 18 or newer. When you are ready for a review, copy your code as text and send it by WhatsApp or email.',

  resources: [
    {
      label: 'MDN: Using Promises',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises',
      description: 'The official guide to Promises.',
    },
    {
      label: 'MDN: async function',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
      description: 'Reference for async functions and await.',
    },
    {
      label: 'MDN: Using Fetch',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
      description: 'How to make HTTP requests with fetch.',
    },
    {
      label: 'MDN: The event loop',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop',
      description: 'How the event loop, the stack and the queues work.',
    },
    {
      label: 'Send your code on WhatsApp',
      url: 'https://wa.me/254703141296',
      description: 'Send your code as text for a review.',
    },
    {
      label: 'Email your code for review',
      url: 'mailto:info@webmerchants.co.ke?subject=Project%20JS%20Week%202%20Day%205%20code%20review',
      description: 'Send your code as text and tell us what you are not sure about.',
    },
  ],

  prev: { week: 2, day: 4 },
  next: null,
}