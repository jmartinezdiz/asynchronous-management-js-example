# 🚀 Asynchronous Programming in JavaScript

## 📖 Table of Contents

- [📚 Ways to handle asynchrony](#ways-to-handle-asynchrony)
  - [Callbacks](#1-callbacks)
  - [Promises](#2-promises)
  - [Async/Await](#3-asyncawait)
- [🔄 Comparison](#comparison)
  - [📊 Comparison table](#comparison-table)
  - [⚖️ Pros and cons](#pros-and-cons)
  - [🎯 Code comparison](#code-comparison)
- [💻 Practical examples](#practical-examples)
  - [📂 Project structure](#project-structure)
  - [🗄️ Explanation](#explanation)
  - [⚙️ Available code](#available-code)
  - [🧪 Testing](#testing)
- [📚 Additional resources](#additional-resources)
- [📝 Executive summary](#executive-summary)
  - [🎯 The golden rules](#the-golden-rules)
  - [📌 Key points](#key-points)

---

## 📚 Ways to handle asynchrony

### 1. **Callbacks**

Callbacks are functions passed as arguments to other functions and executed when an asynchronous operation completes. They represent the most fundamental way to handle asynchronous operations in JavaScript, allowing code to continue executing while waiting for a asynchronous task (like I/O) to finish.

#### 1.1 Example

```javascript
// Definition
const fetchFirst = function(name, columnName, columnValue, onSuccess, onFailure) {
  try {
    const onSuccessFetch = function(data) {
      try {
        const value = data.filter(function(x) {
          return x[columnName] == columnValue;
        })[0];
        onSuccess(value);
      } catch(e) {
        onFailure(e);
      }
    };
    const onFailureFetch = function(e) {
      throw e;
    };
    Db.fetch(name, onSuccessFetch, onFailureFetch);
  } catch (e) {
    onFailure(e);
  }
};

// Usage
fetchFirst(
  "Car",
  "id",
  1,
  function(car) { console.log(car) },
  function(e) { console.log(e) }
);
```

#### 1.2 The Problem: Callback Hell 🔥

Although this example is simple, it shows how we need to define nested functions to chain operations:

```javascript
const getOwnerByCarId = function(cardId, onSuccess, onFailure) {
  const onSuccessCar = function(car) {
    car ?
      fetchFirst("Owner", "id", car.ownerId, onSuccess, onFailure) :
      onSuccess(undefined);
  };
  fetchFirst("Car", "id", cardId, onSuccessCar, onFailure);
}
```

---

### 2. **Promises**

Promises (ES6/ES2015) represent a value that will be available now, in the future, or never. They offer a cleaner alternative to callbacks by restoring control flow to the caller (solving the Inversion of Control issue) and providing a standardized way to handle success and failure.

A Promise has three states:

- `pending`: initial state, neither fulfilled nor rejected.
- `fulfilled`: operation completed successfully.
- `rejected`: operation failed.

Crucially, promises are immutable once resolved and allow for method chaining using `.then()` function, which helps flatten nested logic.

#### 2.1 Example

```javascript
// Definition
const fetchFirst = function(name, columnName, columnValue) {
  return Db.fetch(name).then(function(data) {
    return data.filter(function(x) {
      return x[columnName] == columnValue;
    })[0];
  });
};

// Usage
fetchFirst("Car", "id", 1)
  .then(function(car) { console.log(car) })
  .catch(function(e) { console.log(e) });
```

#### 2.2 Chaining

One of the most powerful features of Promises is the ability to **chain** them.

- If you return a value from a `.then()` callback, the next `.then()` receives that value.
- If you return a **new Promise**, the chain **waits** for that Promise to resolve before executing the next step.

This creates a linear flow of execution, eliminating the deep nesting of callbacks. The code becomes flatter and significantly easier to read and maintain.

Compare this with the "Callback Hell" example above:

```javascript
const getOwnerByCarId = function(cardId) {
  return fetchFirst("Car", "id", cardId).then(function(car) {
    return car && fetchFirst("Owner", "id", car.ownerId);
  });
}
```

---

### 3. **Async/Await**

Async/Await (ES2017) is syntactic sugar built on top of Promises that allows you to write asynchronous code that looks and behaves like synchronous code.

- The `async` keyword ensures the function returns a Promise.
- The `await` keyword pauses the execution of the function until the Promise is resolved.

This enables the use of standard `try/catch` blocks for error handling and makes complex flows significantly easier to read and debug.

#### 3.1 Example

```javascript
// Definition
const fetchFirst = async function(name, columnName, columnValue) {
  let data = await Db.fetch(name);
  return data.filter(function(x) {
    return x[columnName] == columnValue;
  })[0];
};

// Usage
(async () => {
  try {
    const car = await fetchFirst("Car", "id", 1);
    console.log(car);
  } catch (e) {
    console.log(e);
  }
})();
```

#### 3.2 Readability

By using `async/await`, the code achieves the highest level of readability. The logic for fetching dependent data (owner by car ID) appears completely synchronous, eliminating both callback nesting and promise chaining syntax.

We can simply assign the result of an awaited promise to a variable and use it in the next line, just like in standard synchronous programming.

Compare this with previous examples above:

```javascript
const getOwnerByCarId = async function(cardId) {
  const car = await getCarById(cardId);
  return car && await getOwnerById(car.ownerId);
};
```

---

## 🔄 Comparison

### 📊 Comparison table

| Feature | Callbacks | Promises | Async/Await |
|----------------|-----------|----------|-------------|
| **Introduction** | Since the beginning | ES6 (2015) | ES2017 |
| **Readability** | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Maintainability** | Low | Medium | High |
| **Error Handling** | Manual at each level | `.catch()` | `try/catch` |
| **Debugging** | Difficult | Medium | Easy |
| **Composition** | Complex | Good | Excellent |
| **Browser Support** | ✅ Universal | ✅ Modern | ✅ Modern |
| **Performance** | ⚡⚡⚡ | ⚡⚡⚡ | ⚡⚡⚡ |
| **Learning Curve** | Low | Medium | Medium |

### ⚖️ Pros and cons

#### Callbacks

##### ✅ Pros

- ✔️ **Conceptual Simplicity** - Easy to understand initially
- ✔️ **Universal Compatibility** - Works in all environments
- ✔️ **No Dependencies** - Does not require modern features
- ✔️ **Optimal Performance** - No additional overhead
- ✔️ **Total Control** - Explicit flow control

##### ❌ Cons

- ✖️ **Callback Hell** - Excessive and unreadable nesting
- ✖️ **Complex Error Handling** - Must verify at each level
- ✖️ **Difficult Composition** - Combining operations is complicated
- ✖️ **Difficult Debugging** - Confusing stack traces
- ✖️ **Duplicated Code** - A lot of repeated control logic
- ✖️ **No Parallelism** - Difficult to execute multiple operations

#### Promises

##### ✅ Pros

- ✔️ **Flatter Code** - Avoids callback hell
- ✔️ **Centralized Error Handling** - A single `.catch()`
- ✔️ **Elegant Chaining** - `.then()` easy to read
- ✔️ **Powerful Composition** - `Promise.all()`, `Promise.race()`
- ✔️ **Clear States** - pending/fulfilled/rejected
- ✔️ **Language Standard** - Part of ECMAScript
- ✔️ **Better Debugging** - Improved stack traces

##### ❌ Cons

- ✖️ **Verbose Syntax** - Many chained `.then()`
- ✖️ **Learning Curve** - New concepts to understand
- ✖️ **Limited Compatibility** - Requires polyfills in IE
- ✖️ **Less Intuitive** - Not as natural as synchronous code
- ✖️ **Multiple Error Handling** - Can be complex
- ✖️ **Lost Context** - Variables not accessible between `.then()`

#### Async/Await

##### ✅ Pros

- ✔️ **Maximum Readability** - Code that looks synchronous
- ✔️ **Familiar Error Handling** - Standard `try/catch`
- ✔️ **Excellent Debugging** - Clear stack traces
- ✔️ **Linear Code** - Easy to follow the flow
- ✔️ **Less Code** - More concise than promises
- ✔️ **Better Maintainability** - Easy to modify
- ✔️ **Accessible Variables** - Natural scope
- ✔️ **Combinable with Promise.all()** - Maintains promise power
- ✔️ **Modern Standard** - Recommended by the community

##### ❌ Cons

- ✖️ **Requires Understanding Promises** - Built on top of them
- ✖️ **Limited Compatibility** - Doesn't work in very old browsers
- ✖️ **Easy Blocking** - Can make code slow without knowing
- ✖️ **Must be in Async Function** - Cannot be used at top-level (before ES2022)
- ✖️ **Polyfills Needed** - For old browsers

### 🎯 Code comparison

```javascript
// CALLBACK
const getOwnerByCarId = function(cardId, onSuccess, onFailure) {
  const onSuccessCar = function(car) {
    car ?
      fetchFirst("Owner", "id", car.ownerId, onSuccess, onFailure) :
      onSuccess(undefined);
  };
  fetchFirst("Car", "id", cardId, onSuccessCar, onFailure);
}

// PROMISE
const getOwnerByCarId = function(cardId) {
  return fetchFirst("Car", "id", cardId).then(function(car) {
    return car && fetchFirst("Owner", "id", car.ownerId);
  });
}

// ASYNC/AWAIT
const getOwnerByCarId = async function(cardId) {
  const car = await getCarById(cardId);
  return car && await getOwnerById(car.ownerId);
};
```

---

## 💻 Practical examples

This repository includes a complete set of practical examples demonstrating the three approaches to asynchronous programming. All examples are located in the `examples/` folder and implement the same functionality using different techniques, allowing for direct comparison.

### 📂 Structure

```text
examples/
├── callback.js          # Implementation using callbacks
├── promise.js           # Implementation using promises
├── async.js             # Implementation using async/await
├── db/                  # Simulated database module
│   ├── db.js           # Database with asynchronous fetch operations
│   └── tables/         # JSON data tables
│       ├── cars.json   # Car data (124 records)
│       └── owners.json # Owner data (99 records)
└── test/               # Test suite
    ├── index.js        # Test loader
    └── features/       # Test files by feature
        ├── callback-test.js
        ├── promise-test.js
        └── async-test.js
```

### 🗄️ Explanation

The examples use a simple in-memory database (`db/db.js`) that simulates asynchronous operations with a 10ms delay using `setTimeout`. This module is designed to work with both callbacks and promises, making it perfect for demonstrating the different approaches.

Available tables:

- **Car**: Contains 124 vehicles with properties: `id`, `ownerId`, `plateNumber`, `brand`, `model` and `price`.
- **Owner**: Contains 99 owners with properties: `id`, `fullName`, `phone` and `email`.

### ⚙️ Available code

Each example file (`callback.js`, `promise.js`, `async.js`) exports the same four functions with different asynchronous approaches:

1. **`fetchFirst`**: fetches the first record from a table that matches a specific column value.
2. **`getCarById`**: gets a car by their identifier.
3. **`getOwnerById`**: gets an owner by their identifier.
4. **`getOwnerByCarId`**: gets the owner of a specific car by car identifier (demonstrates chaining).

This last function is particularly interesting as it shows how each approach handles dependent asynchronous operations (first fetch the car, then fetch its owner).

### 🧪 Testing

The repository includes a comprehensive test suite using Node.js's native test runner. Each implementation (callbacks, promises, async/await) has its own test file that validates all functions work correctly.

**Run all tests:**

```bash
yarn run test
```

**Requirements:**

- Node.js >= 24 (uses native test runner)

The tests verify:

- ✅ Successful data retrieval
- ✅ Handling of non-existent records
- ✅ Error handling for invalid tables
- ✅ Correct chaining of dependent operations

---

## 📚 Additional resources

- 📖 [MDN - Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- 📖 [MDN - Async/Await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

---

## 📝 Executive summary

### 🎯 The golden rules

- **For new code: Use Async/Await + Promise.all()**. It is the modern industry standard, offering the best readability, maintainability, and developer experience.
- **For new code: Use Promise for complex chains**. It is recomended when you need explicit control over each step of an asynchronous chain.
- **For new code: Avoid callbacks**. Only is recomended use it for old libraries that are not compatible with modern standards.

### 📌 Key points

1. **Callbacks** → Legacy, avoid in new code
2. **Promises** → Solid base, useful for composition
3. **Async/Await** → Modern standard, maximum readability
