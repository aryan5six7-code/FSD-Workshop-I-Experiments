# Experiment 1: Node.js Event-Driven Programming and Event Loop

**Course Outcome:** CO1 | **Knowledge Level:** K2

## Aim
Create a custom `EventEmitter` that triggers `"greet"` and `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
node event-demo.js
```
Or:
```bash
npm start
```

Run the command multiple times to observe which execution order is guaranteed (`synchronous -> process.nextTick -> timers/check`) and which may vary (`setTimeout(0)` vs `setImmediate()` from the main module).

## Expected Output
```text
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
3. setTimeout callback
4. setImmediate callback
```

## Result
Custom `greet`/`exit` events and multiple DOM-like `click` listeners were registered and invoked successfully using `EventEmitter`, and the Node.js event loop execution priority between synchronous code, `process.nextTick()`, `setTimeout()`, and `setImmediate()` was verified.

## Screenshot
Save the terminal screenshot as `../output/Experiment-01.png`.
