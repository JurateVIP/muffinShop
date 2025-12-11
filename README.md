# Muffin Shop E2E Test Suite

Automated end-to-end test suite for the muffin shop website using Playwright and JavaScript.

## Prerequisites

Before running the tests, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

## Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   git clone <repository-url>
   cd muffin-shop-e2e-tests
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers** (if not automatically installed):
   ```bash
   npx playwright install chromium
   ```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (see browser):
```bash
npm run test:headed
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run specific test file:
```bash
npx playwright test tests/checkout.spec.js
```

### Run tests in a specific browser:
```bash
npx playwright test --project=chromium
```
