import { EventEmitter } from "node:events";

// Custom EventEmitter for greet and exit events
const appEmitter = new EventEmitter();

appEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

appEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

// Simulated DOM-like button EventEmitter with multiple listeners
const buttonEmitter = new EventEmitter();

buttonEmitter.on("click", () => {
  console.log("Listener 1: button clicked");
});

buttonEmitter.on("click", () => {
  console.log("Listener 2: update interface");
});

// Trigger custom and button events
appEmitter.emit("greet", "Student");
appEmitter.emit("exit", 0);
buttonEmitter.emit("click");

// Event loop execution order demonstration
console.log("1. Synchronous start");

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

console.log("5. Synchronous end");
