# Playwright Learning

A beginner-friendly Playwright project designed to learn browser automation, end-to-end test execution, and web interaction testing with JavaScript and Playwright.

## Overview

This project demonstrates how to:

- Launch a browser page using Playwright
- Navigate to a website
- Interact with page elements
- Structure a simple test suite in a reusable way
- Run cross-browser tests using Playwright's built-in configuration

## Prerequisites

Before running this project, make sure you have the following installed on your machine:

- Node.js (v18 or later recommended)
- npm
- A modern browser environment supported by Playwright

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/manishtejam71-collab/Playwright_Learning.git
   cd Playwright_Learning
   ```

2. Install project dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browser binaries:
   ```bash
   npx playwright install
   ```

## Installation

To install this project locally:

```bash
npm install
```

If Playwright browsers are not available, install them with:

```bash
npx playwright install --with-deps
```

## Usage

Run the Playwright tests with:

```bash
npx playwright test
```

To open the HTML report after a test run:

```bash
npx playwright show-report
```

## Project Structure

```text
PLAYWRIGHT_LEARNING/
├── tests/
│   └── playwright.spec.ts
├── .gitignore
├── package.json
├── playwright.config.ts
├── README.md
└── package-lock.json
```

## Notes and Features

- Basic Playwright browser automation example
- Cross-browser testing configuration included
- HTML test reporter enabled
- Suitable for learning and expanding with additional test scenarios

## Contributing

This is a learning project, so feel free to add more tests, improve organization, or experiment with additional Playwright features.
