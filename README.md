# JavaScript Fundamental

A collection of hands-on projects and exercises for learning **JavaScript fundamentals** through practical browser-based applications.

This repository explores the core concepts of JavaScript by building small interactive projects using **HTML, CSS, and Vanilla JavaScript** without relying on external frameworks or libraries.

Instead of focusing only on syntax and theory, each exercise demonstrates how JavaScript works in a real browser environment — from manipulating the DOM and handling user interactions to performing calculations and updating content dynamically.

The goal is to build a stronger understanding of JavaScript fundamentals through simple, practical, and runnable examples.

## Overview

This repository serves as a learning playground for exploring fundamental JavaScript concepts through small projects.

Each project has its own HTML, CSS, and JavaScript files, making it easier to understand how the three technologies work together:

- **HTML** provides the structure and elements of the application.
- **CSS** handles the visual presentation and layout.
- **JavaScript** implements the logic, handles user interactions, and updates the DOM.

The projects are intentionally kept relatively small so that the underlying JavaScript logic remains easy to inspect and understand.

## Projects

The repository currently contains the following exercises:

### 1. Counter

A simple interactive counter that allows users to increase, decrease, and reset a numerical value.

**Files:**
- `Counter.html`
- `Counter.css`
- `Counter.js`

**JavaScript concepts covered:**
- Variables using `let`.
- DOM selection with `document.getElementById()`.
- Event handling with `onclick`.
- Function expressions.
- Increment (`++`) and decrement (`--`) operators.
- Updating HTML content through `textContent`.

**How it works:**

The application initializes a counter variable with a value of `0`. Each button interaction modifies the variable and updates the displayed number.

| Action | Behavior |
|---|---|
| Increase | Increments the counter by 1. |
| Decrease | Decrements the counter by 1. |
| Reset | Returns the counter to 0. |

### 2. Digital Clock

A real-time digital clock that displays the current local time in a 12-hour format with AM/PM indicators.

**Files:**
- `DigitalClock.html`
- `DigitialClock.css`
- `DigitalClock.js`
- `march.jpg`

**JavaScript concepts covered:**
- The JavaScript `Date` object.
- `getHours()`, `getMinutes()`, and `getSeconds()`.
- `setInterval()`.
- Conditional expressions using the ternary operator.
- String conversion with `toString()`.
- String formatting using `padStart()`.
- Template literals.
- Dynamic DOM updates.

**How it works:**

The application creates a `Date` object to retrieve the current time. The hour, minute, and second values are then formatted and displayed inside the clock element.

The `setInterval()` function schedules the clock update every second.

Additional formatting logic converts the 24-hour value into a 12-hour display and determines whether the current time is AM or PM.

### 3. Number Guessing Game

An interactive number guessing game where the application generates a random number between 1 and 100 and asks the user to guess it.

**Files:**
- `NumGuess.html`
- `NumGuess.css`
- `NumGuess.js`

**JavaScript concepts covered:**
- `Math.random()`.
- `Math.ceil()`.
- Variables and boolean state.
- User input handling.
- Type conversion using `Number()`.
- Input validation using `isNaN()`.
- Conditional statements (`if`, `else if`, and `else`).
- Boolean checkbox validation.
- DOM manipulation.
- Browser alerts and console output.

**How it works:**

1. The application generates a random number between 1 and 100 when the script is loaded.
2. The user enters a guess.
3. The user must check the confirmation checkbox before submitting.
4. JavaScript converts the input into a number and validates it.
5. The submitted guess is compared against the generated number.
6. The application displays whether the user has won or should try again.

The current implementation uses a button-driven interaction model rather than a continuously running guessing loop.

### 4. Temperature Converter

A temperature conversion tool that converts values between Celsius and Fahrenheit.

**Files:**
- `temp.html`
- `temp.css`
- `temp.js`

**JavaScript concepts covered:**
- Reading values from HTML input elements.
- Numeric conversion using `Number()`.
- Input validation using `isNaN()`.
- Radio button selection through the `checked` property.
- Conditional branching.
- Arithmetic operations.
- Template literals.
- Dynamic DOM updates.

**Supported conversions:**

**Celsius to Fahrenheit**

\[
F = (C \times \frac{9}{5}) + 32
\]

**Fahrenheit to Celsius**

\[
C = (F - 32) \times \frac{5}{9}
\]

**How it works:**

The user enters a temperature value and selects a conversion direction using radio buttons. When the submit button is clicked, JavaScript reads the input, checks the selected conversion option, calculates the result, and displays the converted temperature.

### 5. Additional Number Guessing Exercise

The repository also contains `num.js`, an alternative implementation of the number guessing exercise.

This file explores a different approach to input validation and guessing logic, including a `do...while` loop and a boolean condition.

It is kept as a separate JavaScript exercise and is not connected to `NumGuess.html` in the current application structure.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Defines page structures, input fields, labels, buttons, and other interface elements. |
| CSS3 | Provides styling, layouts, colors, and visual feedback. |
| JavaScript (Vanilla JS) | Implements application logic, DOM manipulation, calculations, and interactions. |
| Browser DOM API | Allows JavaScript to access and modify HTML elements. |
| Browser APIs | Provides built-in functionality such as alerts, timers, and date handling. |

No frontend framework, package manager, external JavaScript library, or backend service is required by the current projects.

## Repository Structure

```text
javascript-fundamental/
│
├── Counter/
│   │
│   ├── Counter.html
│   ├── Counter.css
│   ├── Counter.js
│   │
│   ├── DigitalClock.html
│   ├── DigitalClock.js
│   ├── DigitialClock.css
│   │
│   ├── NumGuess.html
│   ├── NumGuess.js
│   ├── NumGuess.css
│   │
│   ├── temp.html
│   ├── temp.js
│   ├── temp.css
│   │
│   ├── num.js
│   └── march.jpg
│
└── .gitattributes
```

### File Organization

The exercises are grouped inside the `Counter/` directory.

Each main project follows a simple separation of concerns:

| File Type | Responsibility |
|---|---|
| `.html` | Defines the interface and loads the required CSS and JavaScript files. |
| `.css` | Controls the appearance and layout of the interface. |
| `.js` | Contains the logic and behavior of the application. |
| `.jpg` | Provides the background image used by the Digital Clock. |

For example, the Counter project follows this structure:

```text
Counter/
├── Counter.html
├── Counter.css
└── Counter.js
```

The HTML file links to the stylesheet and loads the JavaScript file. JavaScript then selects the required HTML elements and attaches event handlers to the buttons.

This separation makes it easier to identify which part of the project is responsible for structure, presentation, and behavior.

## Getting Started

Since the projects use plain HTML, CSS, and JavaScript, there is no build process or dependency installation required.

### 1. Clone the Repository

```bash
git clone https://github.com/DannyAmarta/javascript-fundamental.git
```

### 2. Navigate to the Project Directory

```bash
cd javascript-fundamental
```

### 3. Open a Project

Navigate into the `Counter/` directory and open the HTML file of the project you want to explore.

For example:

```text
Counter/Counter.html
```

You can open the file directly in a modern web browser.

Alternatively, use the **Live Server** extension in Visual Studio Code to serve the project locally.

### 4. Explore the JavaScript

Open the corresponding `.js` file in your code editor.

For example:

```text
Counter/Counter.js
```

Modify the JavaScript logic, save the file, and refresh the browser to see the changes.

## Learning Concepts

The exercises provide practical exposure to several fundamental JavaScript topics.

| Concept | Where It Is Used |
|---|---|
| Variables (`let`, `const`) | Counter, Digital Clock, Number Guessing Game, Temperature Converter |
| DOM Selection | All interactive projects |
| DOM Manipulation | Counter, Digital Clock, Number Guessing Game, Temperature Converter |
| Event Handling | Counter, Number Guessing Game, Temperature Converter |
| Functions | Counter, Digital Clock, Number Guessing Game |
| Conditional Statements | Digital Clock, Number Guessing Game, Temperature Converter |
| Boolean Logic | Number Guessing Game |
| Type Conversion | Number Guessing Game, Temperature Converter |
| Input Validation | Number Guessing Game, Temperature Converter |
| Mathematical Operations | Counter, Number Guessing Game, Temperature Converter |
| Built-in JavaScript Objects | Digital Clock (`Date`, `Math`) |
| Timers | Digital Clock (`setInterval`) |
| Loops | Additional Number Guessing Exercise (`do...while`) |
| String Formatting | Digital Clock (`padStart`, template literals) |

## Project Scope

This repository focuses on learning and practicing JavaScript fundamentals through small client-side applications.

The current implementation does not include:

- A backend or server-side application.
- Database integration.
- User authentication.
- External API consumption.
- A frontend framework such as React, Vue, or Angular.
- A build system or bundler.
- Automated testing.
- A production deployment configuration.

All application logic runs directly in the browser.

## Notes and Known Limitations

These projects are learning exercises, so some implementations are intentionally simple and may have areas for improvement.

For example:

- The Number Guessing Game currently logs the "too low" and "too high" hints to the browser console rather than displaying them directly in the page.
- The `hasWon` state is declared in the guessing game but is not currently used to prevent further guesses after winning.
- The alternative `num.js` exercise uses a `do...while` loop around a single input value, rather than a full interactive guessing loop.
- The Temperature Converter displays an input validation message but does not immediately stop execution after detecting an invalid number.
- The Digital Clock updates its display every second through `setInterval()` and relies on the browser's local system time.

These details reflect the current code and can serve as opportunities for further practice.

## Possible Improvements

The projects can be extended as learning progresses:

- Add keyboard input support to the Counter.
- Add start, stop, and reset functionality to the Digital Clock.
- Display guessing hints directly in the Number Guessing Game.
- Track the number of attempts in the guessing game.
- Add input constraints and improved validation to the Temperature Converter.
- Improve responsive layouts and accessibility.
- Refactor repeated logic into reusable functions.
- Add additional exercises covering arrays, objects, loops, array methods, callbacks, and asynchronous JavaScript.

These are potential learning extensions, not features currently implemented in the repository.

## Purpose

The main purpose of this repository is to strengthen the understanding of JavaScript by writing and experimenting with code.

Each project represents a small step toward understanding how JavaScript interacts with web pages and how programming fundamentals can be applied to solve practical problems.

**Learn the fundamentals. Build small projects. Understand how JavaScript works.**

---

Repository: [DannyAmarta/javascript-fundamental](https://github.com/DannyAmarta/javascript-fundamental)
