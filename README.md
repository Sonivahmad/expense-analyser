# Expense Analyser

## Project Description

This project analyses expenses stored in a text file using Node.js. It demonstrates file handling, JavaScript array methods, loops, switch statements, closures, and asynchronous programming.

## 1. Warmup.js

The first output is `undefined` because `var` is hoisted but its value is not assigned until execution reaches the assignment. The array output is `99 1` because the alias changes the original array, while the spread operator creates a separate copy. The counter prints `3`, and the comparison prints `true false`.

If `console.log(b)` is uncommented before the `let b = 10` declaration, JavaScript throws a ReferenceError because of the Temporal Dead Zone.

## 2. Synchronous and Asynchronous Reading

Synchronous reading blocks further JavaScript execution until the file has been read. Asynchronous reading allows JavaScript to continue executing other work while the file operation is handled by Node.js.

The operating system and Node.js handle the file operation in the background. When the operation finishes, its callback is scheduled to run by the event loop.

## 3. Closure and Budget Tracker

The `createBudgetTracker()` function creates a local variable called `spent` and returns an inner function. The inner function remembers and updates `spent` even after the outer function has finished executing. This is called a closure.

## 4. Package Version and package-lock.json

The `^` symbol before a package version in package.json allows npm to install compatible newer minor and patch versions within the same major version. The package-lock.json file records the exact dependency versions installed, helping keep installations consistent across different computers.
