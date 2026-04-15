import { SeedQuestion } from '../types/index.js';

export const seedQuestions: SeedQuestion[] = [
  // ─────────────────────────────────────────────────────────────
  // JAVASCRIPT (20 questions)
  // ─────────────────────────────────────────────────────────────
  {
    title: 'Array sort without comparator',
    description: 'This function is supposed to sort an array of scores from lowest to highest. What is wrong?',
    buggyCode: `const scores = [100, 80, 9, 55, 20];
const sorted = scores.sort();
console.log(sorted);
// Expected: [9, 20, 55, 80, 100]
// Actual:   [100, 20, 55, 80, 9]`,
    correctCode: `const scores = [100, 80, 9, 55, 20];
const sorted = scores.sort((a, b) => a - b);
console.log(sorted);
// [9, 20, 55, 80, 100] ✓`,
    options: [
      'The array must be copied before sorting',
      'sort() without a comparator converts elements to strings and sorts lexicographically',
      'sort() only works correctly with string arrays',
      'reverse() should be used instead of sort()',
    ],
    correctAnswer: 1,
    explanation:
      "JavaScript's Array.prototype.sort() without a comparator converts elements to strings and sorts them in Unicode/lexicographic order. So 100 sorts before 9 because \"1\" < \"9\". Always provide a numeric comparator: `arr.sort((a, b) => a - b)` for ascending order.",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'var hoisting in loop closures',
    description: 'This code is supposed to log 0, 1, 2 after 100ms each. What is wrong?',
    buggyCode: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Expected: 0, 1, 2
// Actual:   3, 3, 3`,
    correctCode: `for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// OR wrap in an IIFE:
// setTimeout(((j) => () => console.log(j))(i), 100)`,
    options: [
      'Arrow functions cannot be used inside for-loops',
      'setTimeout is not designed to work with closures',
      'var is function-scoped, so all callbacks close over the same i which is 3 after the loop',
      'The loop boundary should use <= instead of <',
    ],
    correctAnswer: 2,
    explanation:
      'var is function-scoped, not block-scoped. By the time the setTimeout callbacks fire, the loop has already finished and i === 3. All three closures share the same variable. Fix by using let (block-scoped, creates a new binding per iteration) or by capturing i in an IIFE.',
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'NaN is never equal to itself',
    description: 'This function should return true when passed NaN. What is wrong?',
    buggyCode: `function isInvalid(value) {
  return value === NaN;
}

console.log(isInvalid(NaN));   // false — expected true!
console.log(isInvalid(42));    // false — correct`,
    correctCode: `function isInvalid(value) {
  return Number.isNaN(value);
}

console.log(isInvalid(NaN));   // true ✓
console.log(isInvalid(42));    // false ✓`,
    options: [
      'NaN is not a valid JavaScript value',
      'Strict equality === does not work with special numeric values',
      'NaN is never equal to itself; use Number.isNaN() instead',
      'The function parameter requires a type annotation',
    ],
    correctAnswer: 2,
    explanation:
      'NaN is the only value in JavaScript that is not equal to itself. NaN === NaN is false by the IEEE 754 spec. Use Number.isNaN(value) for a reliable check. Avoid the older global isNaN() which first coerces its argument (e.g. isNaN("hello") is true).',
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'typeof null quirk',
    description: 'This function should safely convert any value to a string. What is wrong?',
    buggyCode: `function stringify(value) {
  if (typeof value === 'object') {
    return value.toString();  // Throws if value is null!
  }
  return String(value);
}

stringify(null);
// TypeError: Cannot read properties of null (reading 'toString')`,
    correctCode: `function stringify(value) {
  if (value !== null && typeof value === 'object') {
    return value.toString();
  }
  return String(value);
}`,
    options: [
      'null cannot be converted to a string',
      'typeof null === "object" is a known JS quirk; a null check is missing before calling toString()',
      'toString() does not exist on plain objects',
      'The function needs a try-catch block',
    ],
    correctAnswer: 1,
    explanation:
      'typeof null === "object" is a legacy JavaScript bug that was never fixed (it has been this way since JS 1.0). Always check for null separately before treating a value as an object: `value !== null && typeof value === "object"`.',
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Floating-point precision',
    description: 'This discount function is used in a checkout total. What is the bug?',
    buggyCode: `function applyDiscount(price, discountRate) {
  const discounted = price - (price * discountRate);
  return discounted === price * (1 - discountRate);
}

console.log(0.1 + 0.2 === 0.3);  // false!
// applyDiscount(10, 0.1) returns 9.000000000000002`,
    correctCode: `function applyDiscount(price, discountRate) {
  const discounted = price - (price * discountRate);
  return Math.round(discounted * 100) / 100; // Round to cents
}`,
    options: [
      'The subtraction formula is mathematically incorrect',
      'discountRate should be expressed as a whole number (e.g. 10 not 0.1)',
      'Floating-point arithmetic has inherent precision issues; round to the required precision with Math.round or toFixed',
      'JavaScript does not support decimal multiplication',
    ],
    correctAnswer: 2,
    explanation:
      "Binary floating-point cannot represent many decimal fractions exactly. 0.1 + 0.2 equals 0.30000000000000004 in IEEE 754. For monetary values, either round to the appropriate number of decimal places (Math.round(x * 100) / 100) or work in integer cents.",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Loose equality and falsy coercion',
    description: 'This validator should only reject the literal boolean false. What is the bug?',
    buggyCode: `function validate(input) {
  if (input == false) {
    return 'invalid';
  }
  return 'valid';
}

console.log(validate(0));    // 'invalid' — 0 is a valid input!
console.log(validate(''));   // 'invalid' — '' is a valid input!
console.log(validate(null)); // 'invalid' — null is valid here too`,
    correctCode: `function validate(input) {
  if (input === false) {
    return 'invalid';
  }
  return 'valid';
}`,
    options: [
      'The condition logic should use !input instead',
      '== performs type coercion; 0, "", null, and undefined all loosely equal false',
      'false cannot be compared to other types',
      'The function return values are swapped',
    ],
    correctAnswer: 1,
    explanation:
      "Abstract equality (==) applies type coercion rules. 0 == false, '' == false, and null == false are all true because they are recognised as falsy. Use strict equality (===) to avoid these surprises. Always prefer === unless you explicitly need coercion.",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'this context lost on method extraction',
    description: 'Calling greetFn() should print the user\'s name but does not. What is wrong?',
    buggyCode: `const user = {
  name: 'Alice',
  greet() {
    return \`Hi, I'm \${this.name}\`;
  },
};

const greetFn = user.greet;
console.log(greetFn()); // "Hi, I'm undefined"`,
    correctCode: `const user = {
  name: 'Alice',
  greet() {
    return \`Hi, I'm \${this.name}\`;
  },
};

const greetFn = user.greet.bind(user);
console.log(greetFn()); // "Hi, I'm Alice" ✓`,
    options: [
      'this.name should be replaced with user.name',
      'The method should be an arrow function to capture this',
      'When a method is extracted from its object, this loses its binding and becomes undefined (strict mode) or the global object',
      'Object methods cannot be assigned to variables',
    ],
    correctAnswer: 2,
    explanation:
      'In JavaScript, this is resolved at the call site, not at definition time (for regular functions). When greet is assigned to greetFn and called without a receiver, this becomes undefined (strict mode) or window. Fix with .bind(user), an arrow function property, or call as user.greet().',
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Unhandled promise rejection',
    description: 'The app occasionally crashes silently when user data fails to load. What is the bug?',
    buggyCode: `async function loadUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error('Failed to load user');
  return res.json();
}

loadUser(42).then(user => {
  renderUser(user);
});
// If loadUser rejects, nothing handles the error`,
    correctCode: `loadUser(42)
  .then(user => renderUser(user))
  .catch(err => showError(err.message));

// or with async/await:
try {
  const user = await loadUser(42);
  renderUser(user);
} catch (err) {
  showError(err.message);
}`,
    options: [
      'await cannot be used inside async functions that also use .then()',
      'The async function does not have an explicit return type',
      'There is no .catch() or try/catch so errors are silently lost as unhandled rejections',
      'renderUser is called before the data arrives',
    ],
    correctAnswer: 2,
    explanation:
      "Every Promise chain must have a rejection handler. Without .catch() (or try/catch in async code), a rejection causes an UnhandledPromiseRejection warning/error and the failure is invisible to the user. Always handle errors at every await point.",
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'forEach does not await async callbacks',
    description: 'The "All saved!" log appears before the items are actually saved. What is wrong?',
    buggyCode: `async function processItems(items) {
  items.forEach(async (item) => {
    await saveToDatabase(item);
  });
  console.log('All saved!'); // Logs before any item is saved!
}`,
    correctCode: `async function processItems(items) {
  for (const item of items) {
    await saveToDatabase(item);
  }
  console.log('All saved!'); // Now truly all saved ✓
}

// Or in parallel:
async function processItemsParallel(items) {
  await Promise.all(items.map(item => saveToDatabase(item)));
  console.log('All saved!');
}`,
    options: [
      'async cannot be used inside forEach callbacks',
      'saveToDatabase must be called without await',
      'forEach does not await its async callbacks; use for...of or Promise.all instead',
      'The outer function does not need to be async',
    ],
    correctAnswer: 2,
    explanation:
      "Array.forEach() fires callbacks and ignores their return value — it does not wait for Promises. An async callback returns a Promise, but forEach discards it. Use for...of with await for sequential processing, or Promise.all(items.map(...)) for parallel processing.",
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Missing return in array.reduce',
    description: 'This reduce should compute a sum. Why does it return undefined?',
    buggyCode: `const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, curr) => {
  acc + curr; // No return!
});

console.log(sum); // undefined`,
    correctCode: `const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, curr) => {
  return acc + curr;
}, 0);

console.log(sum); // 15 ✓`,
    options: [
      'reduce does not work without an initial value for numbers',
      'reduce does not support arithmetic operations',
      'The block-body arrow function is missing a return statement; the expression result is discarded',
      'acc + curr should use += assignment',
    ],
    correctAnswer: 2,
    explanation:
      "When an arrow function uses curly braces {} (block body), you must explicitly write return. Without it, the callback returns undefined, and acc becomes undefined on the next iteration. Also always provide an initial accumulator (0) as the second argument to reduce to avoid surprises on empty arrays.",
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'splice mutates the original array',
    description: 'getFirstThree is supposed to be a pure function. What is the bug?',
    buggyCode: `function getFirstThree(arr) {
  return arr.splice(0, 3); // Mutates original!
}

const numbers = [1, 2, 3, 4, 5];
const first = getFirstThree(numbers);

console.log(first);   // [1, 2, 3] — looks correct
console.log(numbers); // [4, 5]    — original destroyed!`,
    correctCode: `function getFirstThree(arr) {
  return arr.slice(0, 3); // Returns a copy, no mutation
}

const numbers = [1, 2, 3, 4, 5];
const first = getFirstThree(numbers);

console.log(first);   // [1, 2, 3] ✓
console.log(numbers); // [1, 2, 3, 4, 5] ✓`,
    options: [
      'splice is not a valid array method',
      'The indices (0, 3) are off-by-one',
      'splice mutates the original array and removes elements; use slice to return a copy without mutation',
      'Arrays cannot be partially extracted',
    ],
    correctAnswer: 2,
    explanation:
      "splice(start, deleteCount) modifies the array in place and returns the removed elements. slice(start, end) returns a shallow copy of the subarray without modification. When you need non-destructive extraction, always use slice.",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Promises are always asynchronous',
    description: 'The developer expects name to hold the user name string. What is wrong?',
    buggyCode: `function fetchUserName(id) {
  return fetch(\`/api/user/\${id}\`)
    .then(res => res.json())
    .then(user => user.name);
}

const name = fetchUserName(1);
console.log(name); // Promise { <pending> } — not the name!`,
    correctCode: `async function printUserName(id) {
  const name = await fetchUserName(id);
  console.log(name); // 'Alice' ✓
}

printUserName(1);`,
    options: [
      'The fetch chain is missing a step',
      'fetchUserName returns a Promise; the caller must await it or chain .then()',
      '.then() chains must use arrow functions',
      'The URL template literal is malformed',
    ],
    correctAnswer: 1,
    explanation:
      "Any function that contains asynchronous operations returns a Promise, not the resolved value. You cannot extract a resolved value synchronously. Use await inside an async function, or continue the chain with .then(name => ...).",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'find returns undefined when no match',
    description: 'This code crashes when no admin exists. What is the bug?',
    buggyCode: `const users = [
  { name: 'Alice', role: 'user' },
  { name: 'Bob',   role: 'user' },
];

const adminName = users.find(u => u.role === 'admin').name;
// TypeError: Cannot read properties of undefined (reading 'name')`,
    correctCode: `const admin = users.find(u => u.role === 'admin');
const adminName = admin?.name ?? 'No admin found';`,
    options: [
      'find is not a valid array method',
      'Arrow functions cannot access object properties',
      'find returns undefined when nothing matches; property access on undefined throws a TypeError',
      'Property access should use bracket notation',
    ],
    correctAnswer: 2,
    explanation:
      "Array.find() returns undefined when no element satisfies the predicate. Chaining .name directly on the result without null-checking throws TypeError if there is no match. Use optional chaining (?.) and a fallback (?? or if-check) to handle the missing case safely.",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Object spread is a shallow copy',
    description: 'Changing the copy should not affect the original. What is the bug?',
    buggyCode: `const original = {
  name: 'Alice',
  address: { city: 'NYC', zip: '10001' },
};

const copy = { ...original };
copy.address.city = 'LA'; // Modifies original too!

console.log(original.address.city); // 'LA' — unexpected mutation`,
    correctCode: `// Deep clone the nested object:
const copy = {
  ...original,
  address: { ...original.address },
};
copy.address.city = 'LA';
console.log(original.address.city); // 'NYC' ✓

// For deeply nested structures use structuredClone():
const deepCopy = structuredClone(original);`,
    options: [
      'The spread operator creates a deep clone of all nested objects',
      'Object.assign should be used instead',
      'Spread only performs a shallow copy; nested objects are still shared references',
      'Nested objects cannot be copied with the spread operator',
    ],
    correctAnswer: 2,
    explanation:
      "The spread operator { ...obj } copies only the top-level properties. Nested objects are not cloned — they are copied by reference. Mutating copy.address also mutates original.address. For shallow cloning with overrides use { ...original, address: { ...original.address } }. For deep cloning use structuredClone().",
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Computed property key syntax',
    description: 'The developer wants to create an object with a dynamic key. Why is obj.name undefined?',
    buggyCode: `const key = 'name';

const obj = {
  key: 'Alice', // Uses the literal string "key", not the variable!
};

console.log(obj.name); // undefined
console.log(obj.key);  // 'Alice'`,
    correctCode: `const key = 'name';

const obj = {
  [key]: 'Alice', // Computed property name
};

console.log(obj.name); // 'Alice' ✓`,
    options: [
      'Object keys cannot be derived from variables',
      'String literals cannot be used as variable names',
      'To use a variable as an object key, wrap it in square brackets: [key]',
      'const variables cannot be used in object literals',
    ],
    correctAnswer: 2,
    explanation:
      "In object literals, bare identifiers like key: are treated as literal string keys, not variable lookups. To use a variable or expression as a property name, wrap it in square brackets: { [key]: value }. This is called a computed property name and was introduced in ES2015.",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Falsy check blocks valid zero value',
    description: 'setVolume(0) should mute the speaker, but 0 always gets replaced by 50. What is wrong?',
    buggyCode: `function setVolume(level) {
  if (!level) {
    level = 50; // Default
  }
  return level;
}

console.log(setVolume(0));   // 50 — but 0 is a valid volume!
console.log(setVolume(null)); // 50 — correct default
console.log(setVolume(30));  // 30 — correct`,
    correctCode: `function setVolume(level) {
  if (level == null) { // Catches null and undefined only
    level = 50;
  }
  return level;
  // Or use nullish coalescing: return level ?? 50;
}`,
    options: [
      'Volume level 0 is not a valid value',
      'The default value logic should use !== instead',
      '!level is truthy for 0, "", false etc.; use level == null or level ?? 50 to only catch null/undefined',
      'Arrow functions should be used for parameter defaults',
    ],
    correctAnswer: 2,
    explanation:
      "!level is true for ALL falsy values: 0, \"\", false, null, undefined, NaN. This incorrectly treats 0 as missing. To guard only against null and undefined, use level == null (which is true for both null and undefined and nothing else), or the nullish coalescing operator: level ?? 50.",
    difficulty: 'easy',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'JSON.parse loses Date objects',
    description: 'After round-tripping through JSON, date methods crash. What is the bug?',
    buggyCode: `const event = {
  title: 'Meeting',
  date: new Date('2024-01-15'),
};

const serialized   = JSON.stringify(event);
const parsed       = JSON.parse(serialized);

console.log(parsed.date instanceof Date); // false!
parsed.date.getFullYear(); // TypeError: not a function`,
    correctCode: `const parsed = JSON.parse(serialized);
// Manually revive the date:
parsed.date = new Date(parsed.date);
console.log(parsed.date.getFullYear()); // 2024 ✓

// Or use a JSON.parse reviver:
const parsed2 = JSON.parse(serialized, (key, val) =>
  key === 'date' ? new Date(val) : val
);`,
    options: [
      'Dates cannot be stored inside objects',
      'JSON.stringify removes Date objects from output',
      'JSON serialises Date objects as ISO strings; after JSON.parse they are plain strings, not Date instances',
      'getFullYear() requires a UTC Date object',
    ],
    correctAnswer: 2,
    explanation:
      "JSON has no native date type. JSON.stringify converts a Date to its ISO 8601 string representation. JSON.parse then produces a plain string, not a Date object. You must reconstruct Date objects manually: new Date(parsed.date), or use a JSON.parse reviver function.",
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'map always preserves array length',
    description: 'The developer wants to double only values greater than 5 and discard the rest. What is the bug?',
    buggyCode: `function doubleIfLarge(arr) {
  return arr.map(n => {
    if (n > 5) return n * 2;
    // Implicit return undefined for items <= 5
  });
}

console.log(doubleIfLarge([3, 7, 2, 8]));
// [undefined, 14, undefined, 16] — not [14, 16]`,
    correctCode: `function doubleIfLarge(arr) {
  return arr
    .filter(n => n > 5)
    .map(n => n * 2);
}

console.log(doubleIfLarge([3, 7, 2, 8])); // [14, 16] ✓`,
    options: [
      'map cannot be combined with filtering logic',
      'The function should use a for loop instead',
      'map always preserves array length; for filtering you need filter().map() or reduce()',
      'The multiplication must be applied before the condition',
    ],
    correctAnswer: 2,
    explanation:
      "Array.map() always returns an array of the same length. When a callback returns nothing, the element becomes undefined. To both filter and transform, chain .filter().map(), or use a single .reduce() that skips unwanted items.",
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Destructuring rename shadows original key',
    description: 'The developer renames error to err but then accidentally uses the original name. What happens?',
    buggyCode: `const response = { data: null, error: 'Not found', status: 404 };

const { data, error: err } = response;

if (error) {               // ReferenceError: error is not defined
  console.log('Error:', error);
}`,
    correctCode: `const { data, error: err } = response;

if (err) {
  console.log('Error:', err); // ✓
}`,
    options: [
      'Destructuring with renaming is invalid JavaScript',
      'The renamed binding is err, not error; the original key name is no longer a binding in scope',
      'The property error does not exist after destructuring',
      'null values cannot be destructured',
    ],
    correctAnswer: 1,
    explanation:
      "In destructuring, the pattern { error: err } means: read the 'error' property and bind it to a variable named err. The binding 'error' is NOT created — only 'err' is. Using the original key name afterwards causes a ReferenceError.",
    difficulty: 'medium',
    category: 'javascript',
    language: 'javascript',
  },
  {
    title: 'Microtask queue ordering',
    description: 'What is the order of the console.log outputs?',
    buggyCode: `console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('4');

// Developer expects: 1, 2, 3, 4
// Actual output: ?`,
    correctCode: `// Correct expected output: 1, 4, 3, 2
//
// Execution order:
// 1. Synchronous code: logs 1, schedules setTimeout, schedules microtask, logs 4
// 2. Microtask queue drains: logs 3
// 3. Macrotask queue: logs 2`,
    options: [
      '1, 2, 3, 4 — code executes in written order',
      '1, 4, 2, 3 — setTimeout and promises are both macrotasks',
      '1, 4, 3, 2 — synchronous first, then microtasks (Promises), then macrotasks (setTimeout)',
      '4, 1, 3, 2 — await causes synchronous re-ordering',
    ],
    correctAnswer: 2,
    explanation:
      "JavaScript has two task queues. Macrotasks (setTimeout, setInterval, I/O) are processed one at a time. Microtasks (Promise.then, queueMicrotask) run immediately after the current task and before any macrotask. So: synchronous code runs fully → microtask queue drains → next macrotask runs. Output: 1, 4, 3, 2.",
    difficulty: 'hard',
    category: 'javascript',
    language: 'javascript',
  },

  // ─────────────────────────────────────────────────────────────
  // TYPESCRIPT (20 questions)
  // ─────────────────────────────────────────────────────────────
  {
    title: 'any disables type checking',
    description: 'The TypeScript compiler raises no errors, but the code crashes at runtime. What is the root cause?',
    buggyCode: `function processInput(input: any) {
  return input.toUpperCase(); // No TS error, but crashes for numbers!
}

processInput(42);
// TypeError: input.toUpperCase is not a function`,
    correctCode: `function processInput(input: unknown) {
  if (typeof input === 'string') {
    return input.toUpperCase(); // Safe — narrowed to string ✓
  }
  throw new TypeError('Expected a string');
}`,
    options: [
      'any is not a valid TypeScript type',
      'toUpperCase should be toString().toUpperCase()',
      'Using any disables all type checks; use unknown and narrow the type before accessing methods',
      'Function parameters always require explicit type annotations',
    ],
    correctAnswer: 2,
    explanation:
      "The any type is an escape hatch that disables TypeScript's type system entirely. TypeScript trusts you and skips all checks on any-typed values. Prefer unknown, which requires you to narrow the type before using it, preserving type safety.",
    difficulty: 'easy',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Unsafe type assertion with as',
    description: 'TypeScript compiles with no errors, but the code crashes at runtime. What is the issue?',
    buggyCode: `interface User {
  name: string;
  age: number;
}

const raw: unknown = JSON.parse(apiResponse);
const user = raw as User; // Tells TS "trust me"

console.log(user.name.toUpperCase());
// Runtime crash if apiResponse is "{}" or malformed`,
    correctCode: `function isUser(val: unknown): val is User {
  return (
    typeof val === 'object' &&
    val !== null &&
    'name' in val &&
    'age' in val
  );
}

const raw: unknown = JSON.parse(apiResponse);
if (isUser(raw)) {
  console.log(raw.name.toUpperCase()); // Safe ✓
}`,
    options: [
      'unknown cannot be cast to an interface type',
      'JSON.parse always returns a string type',
      'as assertions bypass runtime checks; validate the data shape before using it',
      'Interfaces cannot be used as type assertions',
    ],
    correctAnswer: 2,
    explanation:
      "Type assertions (as T) are purely compile-time — they do not perform any runtime validation. If the actual data does not match the asserted type, TypeScript will compile fine but the code will crash at runtime. Use type guards or validation libraries (e.g. zod) to verify unknown data from external sources.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Non-null assertion on nullable value',
    description: 'This function crashes when called with null. What is the bug?',
    buggyCode: `interface User {
  name: string;
}

function getUsername(user: User | null) {
  return user!.name.toLowerCase(); // ! asserts user is never null
}

getUsername(null);
// TypeError: Cannot read properties of null (reading 'name')`,
    correctCode: `function getUsername(user: User | null) {
  return user?.name.toLowerCase() ?? 'anonymous';
}`,
    options: [
      'The ! operator negates the boolean value of user',
      'toLowerCase is not applicable to name',
      'The non-null assertion ! tells TypeScript to ignore null; use optional chaining ?. for safe access',
      'Function parameters cannot have union types',
    ],
    correctAnswer: 2,
    explanation:
      "The non-null assertion operator (!) is a compile-time-only escape hatch that tells TypeScript 'I guarantee this is not null or undefined.' If your guarantee is wrong, you get a runtime error. Use optional chaining (?.) to safely access properties that may be null: user?.name.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Interface declaration merging',
    description: 'Adding a second Config interface in a different file causes unexpected required properties. Why?',
    buggyCode: `// config.ts
interface Config {
  timeout: number;
}

// utils.ts — developer thinks this replaces the above
interface Config {
  retries: number;
}

// app.ts
const cfg: Config = { timeout: 5000 };
// TS Error: Property 'retries' is missing!`,
    correctCode: `// Use type alias to avoid accidental merging:
type Config = {
  timeout: number;
};

// Or explicitly extend:
interface BaseConfig { timeout: number; }
interface Config extends BaseConfig { retries: number; }`,
    options: [
      'Interfaces cannot be declared in multiple files',
      'The second interface declaration overwrites the first',
      'TypeScript interfaces support declaration merging; both declarations combine into one — use type to prevent this',
      'retries needs a default value',
    ],
    correctAnswer: 2,
    explanation:
      "TypeScript interfaces with the same name in the same scope (or globally) are merged into a single interface — this is called declaration merging. It is intentional for augmenting external types (e.g. extending Window) but can cause hard-to-debug issues in your own code. Use type aliases if you do not want merging behaviour.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Mutating a readonly property',
    description: 'TypeScript should prevent this mutation. Why does the error occur and how should it be fixed?',
    buggyCode: `interface Point {
  readonly x: number;
  readonly y: number;
}

function translate(point: Point, dx: number): Point {
  point.x += dx; // TS Error: Cannot assign to 'x' (read-only)
  return point;
}`,
    correctCode: `function translate(point: Point, dx: number): Point {
  return { ...point, x: point.x + dx }; // Returns a new object ✓
}`,
    options: [
      'Objects must be declared as const before properties can be readonly',
      '+= does not work with TypeScript numeric types',
      'readonly properties cannot be mutated; return a new object with the updated value using spread',
      'readonly only applies to class properties, not interface properties',
    ],
    correctAnswer: 2,
    explanation:
      "readonly prevents reassignment of a property. This applies to interface properties, class properties, and can be added to array types (ReadonlyArray). Fix mutations by returning a new object: { ...point, x: point.x + dx }. readonly is compile-time only — the underlying JavaScript has no enforcement.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Type must be narrowed before arithmetic',
    description: 'TypeScript reports an error on the multiplication. What is the fix?',
    buggyCode: `type StringOrNumber = string | number;

function double(val: StringOrNumber): StringOrNumber {
  return val * 2;
  // TS Error: Operator '*' cannot be applied to types 'string | number'
}`,
    correctCode: `function double(val: StringOrNumber): StringOrNumber {
  if (typeof val === 'number') {
    return val * 2; // Narrowed to number ✓
  }
  return val.repeat(2); // Narrowed to string ✓
}`,
    options: [
      'Union types cannot be used as function parameters',
      'The return type should always be number',
      'The type must be narrowed first; TypeScript cannot apply * to a value that might be a string',
      '* should be replaced with + for string concatenation',
    ],
    correctAnswer: 2,
    explanation:
      "TypeScript's type system prevents applying numeric operators to union types that include string, because doing so at runtime would produce NaN for strings. Use a typeof type guard to narrow the type before the operation. TypeScript then knows the exact type inside each branch.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Generic lacks a constraint',
    description: 'TypeScript reports that length does not exist on T. What is the fix?',
    buggyCode: `function getLength<T>(value: T): number {
  return value.length;
  // TS Error: Property 'length' does not exist on type 'T'
}`,
    correctCode: `function getLength<T extends { length: number }>(value: T): number {
  return value.length; // Allowed — T is constrained to have .length ✓
}

// Works for: string, array, NodeList, etc.
getLength('hello');  // 5
getLength([1, 2, 3]); // 3`,
    options: [
      'Generic functions cannot return number',
      'T must be inferred from the return type',
      'Add a constraint: T extends { length: number } to tell TypeScript T always has a length property',
      'Generics cannot access member properties',
    ],
    correctAnswer: 2,
    explanation:
      "Without a constraint, T can be any type — including ones without a .length property (e.g. number, boolean). Constrain T to types that have .length: T extends { length: number } or T extends string | any[]. This lets TypeScript safely allow the .length access.",
    difficulty: 'hard',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Custom type guard needs return annotation',
    description: 'TypeScript cannot narrow val to string inside the if block. Why?',
    buggyCode: `function isString(val: unknown): boolean {
  return typeof val === 'string';
}

function process(val: unknown) {
  if (isString(val)) {
    console.log(val.toUpperCase());
    // TS Error: 'val' is of type 'unknown'
  }
}`,
    correctCode: `function isString(val: unknown): val is string {
  return typeof val === 'string';
}

function process(val: unknown) {
  if (isString(val)) {
    console.log(val.toUpperCase()); // Narrowed to string ✓
  }
}`,
    options: [
      'typeof does not work inside functions',
      'unknown cannot be passed to custom predicate functions',
      'Without the "val is string" return type, TypeScript cannot narrow the type through the custom function',
      'toUpperCase() requires an explicit cast',
    ],
    correctAnswer: 2,
    explanation:
      "When a function returns boolean, TypeScript does not automatically use it for narrowing. You must declare it as a type predicate: value is Type. This annotates the function as a type guard, allowing TypeScript to narrow the argument inside the if block.",
    difficulty: 'hard',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Optional parameter can be undefined',
    description: 'This function crashes when role is not provided. What is the bug?',
    buggyCode: `function createUser(name: string, role?: string) {
  const user = { name, role };
  console.log(user.role.toUpperCase()); // Crash if role omitted!
}

createUser('Alice');
// TypeError: Cannot read properties of undefined`,
    correctCode: `function createUser(name: string, role?: string) {
  const user = { name, role };
  console.log(user.role?.toUpperCase() ?? 'NO ROLE');
}

// Or provide a default:
function createUser2(name: string, role = 'guest') {
  console.log(role.toUpperCase()); // Always safe ✓
}`,
    options: [
      'Optional parameters always have a default fallback value',
      'role? makes the parameter required but potentially null',
      'Optional parameters can be undefined; always check before using them',
      'Functions with optional parameters must always be called with all arguments',
    ],
    correctAnswer: 2,
    explanation:
      "A parameter marked with ? is optional — it can be undefined when not provided. TypeScript marks the type as string | undefined but still allows accessing .toUpperCase() on it without a check if you are not in strict mode (or are using the non-null assertion). Always guard optional params before use via optional chaining, default values, or an explicit check.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Missing exhaustiveness check in switch',
    description: 'A new action type was added but no TypeScript error was raised for the missing case. What is the fix?',
    buggyCode: `type Action =
  | { type: 'ADD';   payload: number }
  | { type: 'REMOVE'; id: string }
  | { type: 'CLEAR' }; // Added later — no TS warning!

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'ADD':    return state + action.payload;
    case 'REMOVE': return state;
    default:       return state; // CLEAR silently falls to default
  }
}`,
    correctCode: `function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'ADD':    return state + action.payload;
    case 'REMOVE': return state;
    case 'CLEAR':  return 0;
    default: {
      const _exhaustive: never = action; // TS error if any case is missing
      return state;
    }
  }
}`,
    options: [
      'Switch statements cannot be used with string discriminants',
      'The REMOVE case has wrong logic',
      'The default case swallows unhandled values; use a never assertion to get a compile error for missing cases',
      'default prevents the need for exhaustiveness',
    ],
    correctAnswer: 2,
    explanation:
      "Using default catches all unhandled union members silently. Assigning the action to a never type in the default branch makes TypeScript error if any case is reachable from the default (i.e. a member is unhandled). This is the exhaustiveness check pattern.",
    difficulty: 'hard',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'keyof operates on types, not values',
    description: 'TypeScript reports an error on the keyof expression. How should it be fixed?',
    buggyCode: `const CONFIG = { timeout: 3000, retries: 3, debug: false };

type ConfigKey = keyof CONFIG;
// TS Error: 'CONFIG' refers to a value, but is being used as a type here.`,
    correctCode: `const CONFIG = { timeout: 3000, retries: 3, debug: false };

type ConfigKey = keyof typeof CONFIG;
// 'timeout' | 'retries' | 'debug' ✓`,
    options: [
      'keyof only works with interface declarations',
      'Constants cannot have derived key types',
      'keyof operates on types, not values; use keyof typeof CONFIG to get the type first',
      'CONFIG needs to be declared as const enum',
    ],
    correctAnswer: 2,
    explanation:
      "keyof is a TypeScript type operator — it accepts a type, not a value. CONFIG is a runtime value. To get the type of a value, prefix it with typeof. So the pattern is: keyof typeof myObject to get the union of string keys.",
    difficulty: 'hard',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Awaited is needed for async ReturnType',
    description: 'UserType ends up as a Promise wrapper instead of the object type. What is the fix?',
    buggyCode: `async function getUser() {
  return { name: 'Alice', age: 30 };
}

type UserType = ReturnType<typeof getUser>;
// UserType = Promise<{ name: string; age: number }>
// Developer expected: { name: string; age: number }

const user: UserType = { name: 'Bob', age: 25 }; // TS Error`,
    correctCode: `type UserType = Awaited<ReturnType<typeof getUser>>;
// UserType = { name: string; age: number } ✓`,
    options: [
      'ReturnType does not work with async functions',
      'Utility types cannot be applied to typeof expressions',
      'Async functions always return a Promise; use Awaited<ReturnType<...>> to unwrap it',
      'The getUser function must have an explicit return type annotation',
    ],
    correctAnswer: 2,
    explanation:
      "An async function always wraps its return value in a Promise. ReturnType<typeof asyncFn> therefore gives Promise<T>. TypeScript 4.5 introduced the Awaited<T> utility type, which recursively unwraps all Promise layers. Use Awaited<ReturnType<typeof fn>> to get the resolved value type.",
    difficulty: 'hard',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Tuple elements must be returned in order',
    description: 'The TypeScript error says the return type is wrong. What is the bug?',
    buggyCode: `function swap(pair: [string, number]): [number, string] {
  const [first, second] = pair;
  return [first, second];
  // TS Error: Type '[string, number]' is not assignable to '[number, string]'
}`,
    correctCode: `function swap(pair: [string, number]): [number, string] {
  const [first, second] = pair;
  return [second, first]; // Positions swapped ✓
}`,
    options: [
      'Tuples cannot be destructured',
      'The return type annotation is invalid',
      'The elements are returned in the original order; they must be swapped: [second, first]',
      'Tuple return types must exactly match the parameter type',
    ],
    correctAnswer: 2,
    explanation:
      "Tuple types are positional — the type at each index must match exactly. [first, second] returns [string, number] (the original order), but the function promises to return [number, string]. Swap the variables in the return: [second, first].",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'TypeScript private is compile-time only',
    description: 'A developer claims private prevents runtime access. Are they right?',
    buggyCode: `class BankAccount {
  private balance: number = 0;

  deposit(amount: number) {
    this.balance += amount;
  }
}

const account = new BankAccount();
account.deposit(100);

// TypeScript error at compile time:
// console.log(account.balance);

// But this works at RUNTIME:
console.log((account as any).balance); // 100 — private is not enforced!`,
    correctCode: `class BankAccount {
  #balance: number = 0; // ES2022 private field — truly private at runtime

  deposit(amount: number) {
    this.#balance += amount;
  }
}

const account = new BankAccount();
// (account as any).#balance — SyntaxError: Private field '#balance' must be declared`,
    options: [
      'private makes properties completely inaccessible in JavaScript output',
      'Casting to any is redundant when accessing private members',
      'TypeScript private is compile-time only; use # (JS private fields) for true runtime privacy',
      'Classes should use protected instead of private',
    ],
    correctAnswer: 2,
    explanation:
      "TypeScript's private keyword is erased at compile time — the compiled JavaScript has no enforcement. Any cast to any bypasses TypeScript's checks. JavaScript's # private fields (ES2022) are truly private at runtime: attempting to access them causes a SyntaxError and cannot be bypassed via casting.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'All interface methods must be implemented',
    description: 'TypeScript reports an error on the Document class. What is missing?',
    buggyCode: `interface Printable {
  print(): void;
  getContent(): string;
}

class Document implements Printable {
  print() {
    console.log(this.getContent());
  }
  // Missing getContent() — TS Error!
}`,
    correctCode: `class Document implements Printable {
  print() {
    console.log(this.getContent());
  }

  getContent(): string {
    return 'Document content';
  }
}`,
    options: [
      'Interfaces cannot specify methods with non-void return types',
      'implements makes all interface methods optional',
      'All interface methods must be implemented; getContent(): string is missing from the class',
      'The print() implementation is incorrect',
    ],
    correctAnswer: 2,
    explanation:
      "The implements clause creates a compile-time constraint: the class must provide a concrete (non-abstract) implementation of every member declared in the interface, with compatible (or more specific) types. Missing any member is a TypeScript error.",
    difficulty: 'easy',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'satisfies vs as for object validation',
    description: 'The developer uses as to type-check the palette. What does they miss?',
    buggyCode: `type Colors = 'red' | 'green' | 'blue';
type Palette = Record<Colors, string>;

const palette = {
  red: '#FF0000',
  green: '#00FF00',
  // Missing 'blue' — no TS error with as!
} as Palette;`,
    correctCode: `const palette = {
  red: '#FF0000',
  green: '#00FF00',
  blue: '#0000FF',
} satisfies Palette;
// TS Error if a key is missing or value type is wrong ✓
// Also: palette.red is narrowed to '#FF0000' (literal type), not widened to string`,
    options: [
      'satisfies is not a valid TypeScript keyword',
      'Record types cannot have string values',
      'as casts bypass excess-property and missing-property checks; satisfies validates the type without widening it',
      'All colors must be defined when the Record type is declared',
    ],
    correctAnswer: 2,
    explanation:
      "as T is an assertion that disables type checking for that expression — TypeScript trusts you. It will not report that 'blue' is missing. The satisfies operator (TypeScript 4.9+) checks the value against the type without widening it, catching missing properties and type mismatches at the point of definition.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'type aliases do not support declaration merging',
    description: 'The developer tries to extend the Window type using a type alias. What is wrong?',
    buggyCode: `// Trying to add a property to Window
type Window = {
  myCustomProp: string;
};
// TS Error: Duplicate identifier 'Window'
// type aliases cannot be merged!`,
    correctCode: `// Use interface declaration merging instead:
interface Window {
  myCustomProp: string;
}

// Now window.myCustomProp is valid everywhere ✓`,
    options: [
      'Window cannot be extended in TypeScript',
      'Only class declarations can be merged',
      'type aliases do not support declaration merging; use interface to extend existing global types',
      'You must use declare global to augment global types',
    ],
    correctAnswer: 2,
    explanation:
      "TypeScript interfaces support declaration merging: multiple interface declarations with the same name in the same scope are automatically combined. type aliases do not — redeclaring a type alias is an error. Global type augmentation (like adding properties to Window) requires interface + declare global in a .d.ts file.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Readonly array cannot be mutated',
    description: 'TypeScript reports an error when trying to push to the array. What is wrong?',
    buggyCode: `function processConfig(tags: readonly string[]) {
  tags.push('default'); // TS Error: push does not exist on readonly string[]
  return tags;
}`,
    correctCode: `function processConfig(tags: readonly string[]): string[] {
  return [...tags, 'default']; // Returns a new array ✓
}`,
    options: [
      'readonly arrays have a different push syntax',
      'String arrays cannot use readonly in parameters',
      'readonly string[] prevents all mutating methods (push, pop, splice); return a new array instead',
      'The return type must also be readonly to fix the error',
    ],
    correctAnswer: 2,
    explanation:
      "readonly string[] (or ReadonlyArray<string>) removes all mutating methods from the array's type. This prevents accidental mutation of the caller's array. To build on a readonly array, produce a new array: [...tags, 'default'] or tags.concat('default').",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Access modifiers in constructor shorthand',
    description: 'The class properties are not being stored on the instance. What is the bug?',
    buggyCode: `class Point {
  constructor(x: number, y: number) {
    // Properties not assigned — they just live as local params!
  }
  describe() {
    return \`(\${this.x}, \${this.y})\`; // TS Error: Property 'x' does not exist
  }
}`,
    correctCode: `class Point {
  constructor(public x: number, public y: number) {
    // TypeScript automatically creates and assigns this.x and this.y ✓
  }
  describe() {
    return \`(\${this.x}, \${this.y})\`;
  }
}`,
    options: [
      'Constructor parameters are automatically stored as class properties',
      'describe() cannot access constructor parameters',
      'Without an access modifier (public/private/readonly) on constructor params, they are not automatically stored as class properties',
      'The constructor needs explicit this.x = x assignments',
    ],
    correctAnswer: 2,
    explanation:
      "TypeScript constructor parameter shorthand: adding an access modifier (public, private, protected, or readonly) to a constructor parameter automatically declares a class property with the same name and assigns the parameter to it. Without an access modifier, the parameter is just a local variable that disappears after the constructor runs.",
    difficulty: 'medium',
    category: 'typescript',
    language: 'typescript',
  },
  {
    title: 'Mapped type — adding vs removing readonly',
    description: 'The Mutable type is supposed to remove readonly from all properties, but it adds it instead. What is the bug?',
    buggyCode: `type Mutable<T> = {
  readonly [P in keyof T]: T[P]; // ADDS readonly — wrong!
};

// Should be the opposite of Readonly<T>`,
    correctCode: `type Mutable<T> = {
  -readonly [P in keyof T]: T[P]; // Remove readonly with -readonly ✓
};

// Similarly, to remove optional:
type Required<T> = {
  [P in keyof T]-?: T[P];
};`,
    options: [
      'Mapped types cannot iterate over generic type parameters',
      'readonly cannot be used as a modifier in mapped types',
      'To remove readonly in a mapped type, prefix it with -. Without -, the mapped type adds readonly instead',
      'T[P] should be replaced with NonNullable<T[P]>',
    ],
    correctAnswer: 2,
    explanation:
      "In TypeScript mapped types, you can add or remove modifiers with + and -. Writing readonly adds the modifier; writing -readonly removes it. The + is implied when absent. So { readonly [P in keyof T]: T[P] } is Readonly<T>, while { -readonly [P in keyof T]: T[P] } is Mutable<T>.",
    difficulty: 'hard',
    category: 'typescript',
    language: 'typescript',
  },

  // ─────────────────────────────────────────────────────────────
  // REACT (20 questions)
  // ─────────────────────────────────────────────────────────────
  {
    title: 'Direct state mutation does not re-render',
    description: 'Clicking the button appears to do nothing. What is the bug?',
    buggyCode: `function TodoList() {
  const [todos, setTodos] = React.useState(['Buy milk', 'Walk dog']);

  const addTodo = (newTodo: string) => {
    todos.push(newTodo); // Mutates the existing array!
    setTodos(todos);     // Same reference — React bails out
  };

  return <div>{todos.length} todos</div>;
}`,
    correctCode: `const addTodo = (newTodo: string) => {
  setTodos([...todos, newTodo]); // New array reference ✓
};`,
    options: [
      'useState does not support string arrays',
      'push is not a valid array method in React',
      'Mutating state in place does not trigger re-renders; create a new array with [...todos, newTodo]',
      'The addTodo function needs useCallback',
    ],
    correctAnswer: 2,
    explanation:
      "React uses Object.is() to compare old and new state. If you mutate the existing array and pass the same reference to setState, React sees the same reference and bails out without re-rendering. Always produce a new array: setTodos([...todos, newTodo]) or setTodos(prev => [...prev, newTodo]).",
    difficulty: 'easy',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Index as list key',
    description: 'The list flickers incorrectly when items are deleted from the middle. What is the underlying cause?',
    buggyCode: `function ProductList({ products }: { products: Product[] }) {
  return (
    <ul>
      {products.map((product, index) => (
        <li key={index}>{product.name}</li>
      ))}
    </ul>
  );
}`,
    correctCode: `function ProductList({ products }: { products: Product[] }) {
  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}`,
    options: [
      'key prop is not required for list items',
      'key must be a number, not a string',
      'Using array index as key causes reconciliation bugs when items are reordered or removed; use a stable unique ID',
      'map requires key on the outer component, not the list element',
    ],
    correctAnswer: 2,
    explanation:
      "React uses key to match components between renders. When you use index as key, removing or reordering items causes React to think a different item has the same key, leading to incorrect state being preserved on the wrong element. Always use stable, unique IDs from your data as keys.",
    difficulty: 'easy',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'useEffect with no dependency array',
    description: 'Every keystroke triggers a new network request. What is the bug?',
    buggyCode: `function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    fetchUser(userId).then(setUser);
  }); // No dependency array = runs after EVERY render!

  return <div>{user?.name}</div>;
}`,
    correctCode: `React.useEffect(() => {
  fetchUser(userId).then(setUser);
}, [userId]); // Only re-run when userId changes ✓`,
    options: [
      'useEffect always needs a cleanup function',
      'The .then() callback mutates state outside React',
      'Without the dependency array, useEffect runs after every render, creating infinite request loops',
      'fetchUser must be wrapped in useCallback',
    ],
    correctAnswer: 2,
    explanation:
      "useEffect(fn) with no second argument runs after every single render. Since setUser triggers a re-render, this creates an infinite loop of render → effect → state update → render. Provide a dependency array: [] to run once on mount, or [userId] to re-run only when userId changes.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Stale closure in setInterval',
    description: 'The counter never increments past 1. What is the bug?',
    buggyCode: `function Timer() {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1); // 'count' is always 0 — stale closure!
    }, 1000);
    return () => clearInterval(id);
  }, []); // count not in deps

  return <div>{count}</div>;
}`,
    correctCode: `React.useEffect(() => {
  const id = setInterval(() => {
    setCount(c => c + 1); // Functional update — always uses latest value ✓
  }, 1000);
  return () => clearInterval(id);
}, []);`,
    options: [
      'setInterval cannot be used in React components',
      'The cleanup function is incorrect',
      'count is captured at 0 when the effect runs; use functional update setCount(c => c + 1) to always use the latest value',
      'useState does not support numeric values',
    ],
    correctAnswer: 2,
    explanation:
      "The effect callback closes over count at the time the effect ran (0). Every interval tick reads the stale count. Fix with the functional updater form: setCount(c => c + 1), which takes the current state as an argument rather than reading from the closure. Alternatively, add count to the deps array (but then you must also reset the interval).",
    difficulty: 'hard',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Hook called conditionally',
    description: 'This component crashes on logout. What is the fundamental rules violation?',
    buggyCode: `function UserComponent({ isLoggedIn }: { isLoggedIn: boolean }) {
  if (isLoggedIn) {
    const [user, setUser] = React.useState(null); // Hook inside condition!
    React.useEffect(() => { fetchUser().then(setUser); }, []);
  }

  return <div>...</div>;
}`,
    correctCode: `function UserComponent({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [user, setUser] = React.useState(null); // Always at top level!

  React.useEffect(() => {
    if (isLoggedIn) {
      fetchUser().then(setUser);
    }
  }, [isLoggedIn]);

  return <div>...</div>;
}`,
    options: [
      'useState cannot hold null values',
      'Conditional rendering must use the ternary operator',
      'React rules require hooks to be called at the top level, never inside conditions, loops, or nested functions',
      'Only one hook can be used per component',
    ],
    correctAnswer: 2,
    explanation:
      "React's Rules of Hooks: hooks must always be called in the same order on every render. Putting a hook inside an if-block means it may or may not be called depending on the condition, breaking React's internal linked-list bookkeeping. Move hooks to the top level and put the logic inside them.",
    difficulty: 'hard',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'useState object requires spread to preserve fields',
    description: 'Updating name also clears email and age. What is the bug?',
    buggyCode: `function Form() {
  const [form, setForm] = React.useState({ name: '', email: '', age: 0 });

  const updateName = (name: string) => {
    setForm({ name }); // Replaces the entire object!
    // email and age are now gone
  };
}`,
    correctCode: `const updateName = (name: string) => {
  setForm(prev => ({ ...prev, name })); // Spreads existing fields, overrides name ✓
};`,
    options: [
      'useState only supports primitive values',
      'Object state updates require useReducer',
      'setForm({ name }) replaces the entire state object; spread the previous state first: setForm(prev => ({ ...prev, name }))',
      'State setters do not accept objects directly',
    ],
    correctAnswer: 2,
    explanation:
      "Unlike this.setState in class components, the useState setter replaces the entire state — it does not perform a shallow merge. When updating a field in an object, always spread the previous state first: setForm(prev => ({ ...prev, name })). Using the functional updater form (taking prev) is safer when the update depends on the current value.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Missing subscription cleanup in useEffect',
    description: 'Rapidly switching channels causes duplicate messages and memory leaks. What is the bug?',
    buggyCode: `function LiveFeed({ channelId }: { channelId: string }) {
  const [messages, setMessages] = React.useState<string[]>([]);

  React.useEffect(() => {
    const sub = subscribeToChannel(channelId, (msg: string) => {
      setMessages(prev => [...prev, msg]);
    });
    // No cleanup — old subscription lives on when channelId changes!
  }, [channelId]);
}`,
    correctCode: `React.useEffect(() => {
  const sub = subscribeToChannel(channelId, (msg: string) => {
    setMessages(prev => [...prev, msg]);
  });

  return () => sub.unsubscribe(); // Cleanup on channelId change or unmount ✓
}, [channelId]);`,
    options: [
      'useEffect does not support async subscriptions',
      'channelId should not be in the dependency array',
      'Without a cleanup return function, the old subscription persists when channelId changes, causing duplicate messages and memory leaks',
      'State updates inside subscriptions are not allowed',
    ],
    correctAnswer: 2,
    explanation:
      "When a useEffect dependency changes, React runs the cleanup function (if any) of the old effect before running the new one. Without cleanup, the old subscription keeps firing alongside the new one. Always return a cleanup function from useEffect when you create subscriptions, timers, or event listeners.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'async function passed directly to useEffect',
    description: 'This code causes a React warning. What is wrong with the useEffect signature?',
    buggyCode: `React.useEffect(async () => { // ← async directly
  const data = await fetchData();
  setData(data);
}, []);
// Warning: An effect function must not return anything besides a function,
// which is used for clean-up. It looks like you wrote useEffect(async () => ...)`,
    correctCode: `React.useEffect(() => {
  let active = true;

  async function load() {
    const data = await fetchData();
    if (active) setData(data); // Guard against setting state on unmounted component
  }

  load();
  return () => { active = false; }; // Cleanup ✓
}, []);`,
    options: [
      'useEffect callbacks cannot use await',
      'fetchData should be defined outside the component',
      'useEffect cannot accept an async function directly because async functions return a Promise, not a cleanup function',
      'setData cannot be called inside useEffect',
    ],
    correctAnswer: 2,
    explanation:
      "useEffect expects its callback to return either nothing or a synchronous cleanup function. An async function always returns a Promise. React sees the Promise return value, cannot use it as a cleanup function, and warns. Define an async inner function and call it, then optionally return a cleanup.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'useCallback with stale dependency',
    description: 'Search results never update even when query changes. What is the bug?',
    buggyCode: `function SearchResults({ query }: { query: string }) {
  const [results, setResults] = React.useState([]);

  const search = React.useCallback(() => {
    fetchResults(query).then(setResults); // 'query' is stale!
  }, []); // query missing from deps

  React.useEffect(() => { search(); }, [search]);
}`,
    correctCode: `const search = React.useCallback(() => {
  fetchResults(query).then(setResults);
}, [query]); // query in deps ✓`,
    options: [
      'useCallback cannot call async functions',
      'search should be defined outside the component',
      'query is missing from useCallback\'s dependency array, so search always captures the initial query value',
      'useEffect and useCallback cannot be combined',
    ],
    correctAnswer: 2,
    explanation:
      "useCallback memoises the function and only recreates it when its dependencies change. If query is not listed, the callback is created once with the initial query value and that stale value is used forever. Add all referenced variables to the deps array, or use the query directly inside the useEffect.",
    difficulty: 'hard',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Controlled input missing onChange',
    description: 'The email input is read-only even though the user can see the cursor. Why?',
    buggyCode: `function ContactForm() {
  const [email, setEmail] = React.useState('');

  return (
    <input
      type="email"
      value={email}
      // No onChange handler!
    />
  );
  // Warning: You provided a \`value\` prop without an \`onChange\` handler.
  // This will render a read-only field.
}`,
    correctCode: `<input
  type="email"
  value={email}
  onChange={e => setEmail(e.target.value)} // Makes it fully controlled ✓
/>`,
    options: [
      'value prop cannot be used on controlled inputs in React',
      'useState should not manage form inputs',
      'A controlled input (value prop) needs an onChange handler; without it the input is effectively read-only',
      'value should be changed to defaultValue for editable inputs',
    ],
    correctAnswer: 2,
    explanation:
      "When you set the value prop on an input, React takes control of its value. React will re-render on every keystroke to sync the displayed value with the state. Without onChange, the state never changes, so the rendered value is always the initial state — making the input read-only. Always pair value with onChange.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Context value object created inline causes all consumers to re-render',
    description: 'Every time App re-renders, all context consumers also re-render unnecessarily. Why?',
    buggyCode: `function App() {
  const [user, setUser] = React.useState<User | null>(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {/* Every App render creates a NEW object — all consumers re-render */}
      <Content />
    </UserContext.Provider>
  );
}`,
    correctCode: `function App() {
  const [user, setUser] = React.useState<User | null>(null);
  const value = React.useMemo(() => ({ user, setUser }), [user]);

  return (
    <UserContext.Provider value={value}>
      <Content />
    </UserContext.Provider>
  );
}`,
    options: [
      'Context.Provider does not accept object values',
      'useState values cannot be passed through context',
      'Creating a new object literal inline means a different reference on every render; all consumers see a changed context and re-render',
      'Context does not work with useState',
    ],
    correctAnswer: 2,
    explanation:
      "React Context uses Object.is() to compare old and new context values. An inline object literal { user, setUser } creates a new object reference on every render, so every consumer thinks the context changed and re-renders. Memoize the value with useMemo to preserve the reference when the data hasn't changed.",
    difficulty: 'hard',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'JSX must have a single root element',
    description: 'This component fails to compile. What is the fix?',
    buggyCode: `function UserInfo({ user }: { user: User }) {
  return (
    <h1>{user.name}</h1>
    <p>{user.email}</p>
    // SyntaxError: Adjacent JSX elements must be wrapped in an enclosing tag
  );
}`,
    correctCode: `function UserInfo({ user }: { user: User }) {
  return (
    <>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </>
  );
}`,
    options: [
      'JSX elements cannot include both h1 and p tags',
      'Multiple JSX lines require semicolons between them',
      'JSX must return a single root element; wrap siblings in a Fragment <> or a <div>',
      'User properties must be spread onto individual elements',
    ],
    correctAnswer: 2,
    explanation:
      "JSX compiles to React.createElement() calls, which can only return a single node. Multiple adjacent elements must be wrapped in a single parent. Use React.Fragment (or the shorthand <>) to group elements without adding an extra DOM node.",
    difficulty: 'easy',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'useMemo with stale dependency array',
    description: 'The computed result never updates when multiplier changes. What is the bug?',
    buggyCode: `function Chart({ data, multiplier }: Props) {
  const result = React.useMemo(
    () => expensiveCalculation(data, multiplier),
    [] // Bug: neither data nor multiplier is listed
  );
  return <div>{result}</div>;
}`,
    correctCode: `const result = React.useMemo(
  () => expensiveCalculation(data, multiplier),
  [data, multiplier] // Recompute when inputs change ✓
);`,
    options: [
      'useMemo cannot call functions with arguments',
      'useMemo is redundant when the component is memoized',
      'With empty deps [], the memo computes once and uses stale data and multiplier forever',
      'useMemo does not work with external functions',
    ],
    correctAnswer: 2,
    explanation:
      "useMemo re-runs the factory function only when its dependencies change. An empty array [] means 'compute once and never recompute,' which is useful for truly static values. If the computation depends on changing props or state, add them all to the deps array so the memoised value stays fresh.",
    difficulty: 'hard',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'useState update is not synchronous',
    description: 'The console.log prints the old value immediately after setCount. Why?',
    buggyCode: `function Counter() {
  const [count, setCount] = React.useState(0);

  const add = () => {
    setCount(count + 1);
    console.log(count); // Still logs the OLD value!
  };
}`,
    correctCode: `const add = () => {
  setCount(prev => {
    const next = prev + 1;
    console.log(next); // Correct value inside updater ✓
    return next;
  });
};
// Or use a ref or useEffect to observe the updated value`,
    options: [
      'console.log cannot access React state',
      'The increment formula is wrong',
      'State updates are asynchronous; the component re-renders later, so count still holds the old value',
      'count needs to be accessed via a useRef to read the latest value',
    ],
    correctAnswer: 2,
    explanation:
      "setCount schedules a state update and returns immediately. The state variable count still holds the old value for the rest of the current event handler execution. The updated value is only available on the next render. To work with the next value synchronously, compute it explicitly or use the functional updater form.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'useRef change does not trigger re-render',
    description: 'Clicking the button increments the ref count but the display never updates. Why?',
    buggyCode: `function ClickTracker() {
  const clickCount = React.useRef(0);

  return (
    <div>
      <button onClick={() => clickCount.current++}>Click</button>
      <p>Clicks: {clickCount.current}</p>
      {/* Count visually never changes */}
    </div>
  );
}`,
    correctCode: `function ClickTracker() {
  const [clickCount, setClickCount] = React.useState(0);

  return (
    <div>
      <button onClick={() => setClickCount(c => c + 1)}>Click</button>
      <p>Clicks: {clickCount}</p>
    </div>
  );
}`,
    options: [
      'useRef cannot track numeric values',
      'The onClick handler needs useCallback',
      'Changing ref.current does not trigger a re-render; use useState when the displayed value needs to update',
      'clickCount.current should be called as a function',
    ],
    correctAnswer: 2,
    explanation:
      "useRef stores a mutable object that persists across renders, but mutating .current does NOT schedule a re-render. The JSX reads the ref value at render time, so the display is only updated if the component re-renders for another reason. Use useState when you need the UI to react to a change.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'React.memo is bypassed by new object props',
    description: 'React.memo does not prevent re-renders of MemoItem. Why?',
    buggyCode: `const MemoItem = React.memo(({ config }: { config: object }) => (
  <div>{JSON.stringify(config)}</div>
));

function Parent() {
  return (
    <MemoItem config={{ color: 'red', label: 'Item' }} />
    // Inline object = new reference every render — memo is useless!
  );
}`,
    correctCode: `const CONFIG = { color: 'red', label: 'Item' }; // Stable reference

function Parent() {
  return <MemoItem config={CONFIG} />;
  // Or use useMemo: const config = React.useMemo(() => ({ color, label }), [color, label]);
}`,
    options: [
      'React.memo does not accept object props',
      'style prop cannot receive arbitrary objects',
      'An inline object literal creates a new reference each render; React.memo\'s shallow comparison sees it as different',
      'Custom components need forwardRef before memo',
    ],
    correctAnswer: 2,
    explanation:
      "React.memo uses shallow equality (Object.is per prop). A new object literal { ... } always produces a new reference, so { color: 'red' } !== { color: 'red' } even with identical contents. React.memo's equality check always fails. Move the object outside the component, or memoize it with useMemo.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'children should be typed as ReactNode',
    description: 'The Wrapper component rejects plain text children and multiple children. What is the wrong type?',
    buggyCode: `interface Props {
  children: React.ReactElement; // Too restrictive!
}

function Wrapper({ children }: Props) {
  return <div className="wrapper">{children}</div>;
}

// All of these fail:
<Wrapper>Hello</Wrapper>          // string is not ReactElement
<Wrapper><A /><B /></Wrapper>     // Multiple children
<Wrapper></Wrapper>               // No children`,
    correctCode: `interface Props {
  children: React.ReactNode; // Accepts strings, elements, arrays, null, etc. ✓
}`,
    options: [
      'React components cannot accept children as a prop',
      'div does not support arbitrary children types',
      'ReactElement is too strict; use React.ReactNode which accepts strings, elements, arrays, fragments, and null',
      'children must be explicitly passed as a named prop',
    ],
    correctAnswer: 2,
    explanation:
      "React.ReactElement is the type for a single JSX element (<div />, <MyComponent />). React.ReactNode is the union of all valid React children: ReactElement, string, number, boolean, null, undefined, and arrays thereof. Use ReactNode when you want to accept anything that can be rendered.",
    difficulty: 'easy',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Portal events bubble through the React tree',
    description: 'Clicking inside the modal triggers the App-level click handler. Is this a bug?',
    buggyCode: `const Modal = () => ReactDOM.createPortal(
  <div className="modal" onClick={e => e.stopPropagation()}>
    <button>Close</button>
  </div>,
  document.body
);

function App() {
  return (
    <div onClick={() => console.log('App clicked')}>
      <Modal />
      {/* Clicking the modal div still logs 'App clicked'
          because stopPropagation only stops DOM bubbling */}
    </div>
  );
}`,
    correctCode: `// This is by design. React portal events bubble through the
// React component tree, not the DOM tree.
// To prevent the close button from triggering App's handler,
// handle it at the modal overlay level in the React tree:
const Modal = ({ onClose }) => ReactDOM.createPortal(
  <div
    className="modal-overlay"
    onClick={e => { e.stopPropagation(); onClose(); }}
  >
    <div className="modal-content" onClick={e => e.stopPropagation()}>
      {/* content */}
    </div>
  </div>,
  document.body
);`,
    options: [
      'Portals cannot be used inside other components',
      'stopPropagation prevents all event bubbling including React synthetic events',
      'Portal events bubble through the React component tree (not the DOM tree), so parent React handlers still fire',
      'document.body as the portal target causes events to become global',
    ],
    correctAnswer: 2,
    explanation:
      "React Portals render children into a different DOM node, but events still follow the React component tree — not the DOM tree. This means an event inside a portal bubbles through its React parent components even though the DOM node is elsewhere. stopPropagation prevents bubbling through the DOM tree but not the React tree.",
    difficulty: 'hard',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Error boundaries do not catch useEffect errors',
    description: 'The ErrorBoundary wraps the entire app but the useEffect error is not caught. Why?',
    buggyCode: `class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <h1>Something went wrong.</h1>;
    return this.props.children;
  }
}

function BuggyComponent() {
  React.useEffect(() => {
    throw new Error('Side-effect error'); // NOT caught by ErrorBoundary!
  }, []);
  return <div>OK</div>;
}`,
    correctCode: `// Error boundaries only catch errors during rendering,
// in lifecycle methods, and in constructors.
// For useEffect errors, use try/catch inside the effect:
React.useEffect(() => {
  try {
    riskyOperation();
  } catch (err) {
    setError(err);
  }
}, []);`,
    options: [
      'getDerivedStateFromError is not a valid lifecycle method',
      'Error boundaries can only be placed at the root level',
      'Error boundaries do not catch errors thrown in useEffect, event handlers, or async code — only during rendering',
      'Error boundaries must be functional components in React 18',
    ],
    correctAnswer: 2,
    explanation:
      "Error boundaries catch errors during React's rendering phase, in lifecycle methods, and in constructors of child components. They do NOT catch: errors thrown in event handlers (use try/catch), errors in async code, or errors in useEffect (which runs after rendering). Handle those cases explicitly.",
    difficulty: 'hard',
    category: 'react',
    language: 'tsx',
  },
  {
    title: 'Missing key causes list item state to bleed',
    description: 'Removing an item moves the state from one component to the next. What is missing?',
    buggyCode: `function CheckList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map(item => (
        <CheckItem label={item} /> // No key prop!
      ))}
    </ul>
  );
}

// When items[0] is removed, the checkbox state of item[1] carries
// into the slot of the old item[0] because React reuses the component`,
    correctCode: `{items.map(item => (
  <CheckItem key={item} label={item} /> // ✓ key tells React which instance is which
))}`,
    options: [
      'CheckItem needs to be a class component to hold state',
      'list items should not have their own state',
      'Without a key, React reuses the existing component instance in the same position, applying the new props but keeping the old state',
      'key prop should be placed on the parent ul, not the children',
    ],
    correctAnswer: 2,
    explanation:
      "React uses keys to identify which elements correspond between renders. Without a key, React assumes positional identity: item at index 0 stays at index 0. When an item is removed, the component at position 0 receives new props (the next item's label) but its internal state (e.g. checked) remains from the previous occupant. A stable, unique key prevents this.",
    difficulty: 'medium',
    category: 'react',
    language: 'tsx',
  },
];
