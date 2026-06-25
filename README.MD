RAM & SECONDARY MEMORY : 





// Three ways to declare variables:
var name = "John";     // Old way (function-scoped, avoid in modern JS)
let age = 25;          // Modern way (block-scoped, can be reassigned)
const pi = 3.14;       // Modern way (block-scoped,cannot be reassigned)

// Differences:
let score = 100;
score = 200; // ✅ Can reassign

const gravity = 9.8;
gravity = 10; // ❌ Error! Cannot reassign const

// 1. String - Text data
let name = "Anna";
let message = 'Hello World';
let template = `Hello ${name}`; // Template literal (ES6)

// 2. Number - Both integers and decimals
let integer = 42;
let decimal = 3.14;
let infinity = Infinity;
let notANumber = NaN; // Special type

// 3. Boolean - True/False
let isLogged = true;
let isAdmin = false;

// 4. Undefined - Variable declared but not assigned
let undefinedVar;
console.log(undefinedVar); // undefined

// 5. Null - Intentional absence of value
let empty = null;

// 6. BigInt - Very large integers (ES2020)
let bigNumber = 9007199254740991n;

// 7. Symbol - Unique identifier (ES6)
let id = Symbol("unique");

// Checking types:
console.log(typeof name);     // "string"
console.log(typeof age);      // "number"
console.log(typeof isLogged); // "boolean"
console.log(typeof undefinedVar); // "undefined"
console.log(typeof empty);    // "object" (⚠️ JavaScript quirk!)


storing the values of exponent and mentissa
function can be assign in again in var


# JavaScript Data Types: Primitive vs Non‑Primitive

JavaScript data types are divided into **primitive** and **non‑primitive** (reference) types.

---

## 🧱 Primitive Data Types (7 types)

| Type        | Example                         |
|-------------|---------------------------------|
| `string`    | `"hello"`                       |
| `number`    | `42`, `3.14`, `Infinity`, `NaN` |
| `bigint`    | `9007199254740991n`             |
| `boolean`   | `true`, `false`                 |
| `undefined` | `undefined`                     |
| `symbol`    | `Symbol("id")`                  |
| `null`      | `null`                          |

> ⚠️ `typeof null` returns `"object"` (a known bug), but `null` is a primitive.

---

## 🧳 Non‑Primitive (Reference) Type

Only **one**: `object`

Everything that is not a primitive is an object, including:
- Plain objects `{}`
- Arrays `[]`
- Functions `function(){}`
- Dates, RegExps, Maps, Sets, etc.

---

## 🔍 Key Differences

| Aspect                | Primitive                               | Non‑primitive (Object)                       |
|-----------------------|-----------------------------------------|----------------------------------------------|
| **Mutability**        | Immutable – value itself cannot change  | Mutable – properties/elements can be changed |
| **Storage & Copying** | Stored/copied **by value**              | Stored/copied **by reference**               |
| **Comparison**        | Compared **by value**                   | Compared **by reference** (identity)         |
| **Memory**            | Typically stored on the **stack**       | Stored on the **heap**, reference on stack   |
| **Methods**           | No own methods (auto‑boxed, except `null`/`undefined`) | Have built-in methods and properties         |

---

### 📦 1. Copying Behaviour

```javascript
let a = 10;
let b = a;      // copy by value
b = 20;
console.log(a); // 10 (unchanged)

let obj1 = { name: "Alice" };
let obj2 = obj1;   // copy by reference
obj2.name = "Bob";
console.log(obj1.name); // "Bob" (mutated shared object)


10 === 10               // true (by value)
[1,2] === [1,2]         // false (different objects)
let arr = [1,2];
arr === arr             // true (same reference)

let str = "hello";
str[0] = "H";      // ignored
console.log(str);  // "hello" (primitives are immutable)

let arr = [1,2,3];
arr[0] = 99;       // works
console.log(arr);  // [99, 2, 3]

"hello".toUpperCase(); // "HELLO"
// JS temporarily wraps the primitive in a String object, calls the method, then discards it.
// You cannot attach permanent properties:
let str = "hi";
str.custom = 123;
console.log(str.custom); // undefined