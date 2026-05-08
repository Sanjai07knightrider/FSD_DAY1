# Simple Calculator App

A lightweight calculator web application running on port 3001.

## Features
- ✨ Clean, modern UI with gradient background
- 🧮 Basic operations: Add, Subtract, Multiply, Divide
- ⚡ Real-time calculation via API
- 🎨 Responsive design
- ⌨️ Keyboard support (Press Enter to calculate)

## Project Structure
```
calculator/
├── server.js         # Express server with API endpoints
├── index.html        # Frontend UI
├── package.json      # Dependencies configuration
└── README.md         # This file
```

## Installation & Running

### Option 1: Using Batch File (Windows)
Simply double-click `run.bat` to:
1. Install dependencies
2. Start the server

### Option 2: Manual
```bash
# Navigate to the project directory
cd "d:\FULL STACK DEVELOPMENT\calculator"

# Install dependencies
npm install

# Start the server
npm start
```

## Access the App
Once the server is running, open your browser and go to:
```
http://localhost:3001
```

## How to Use
1. Enter the first number
2. Enter the second number
3. Select an operation (Add, Subtract, Multiply, or Divide)
4. Click "Calculate" button (or press Enter)
5. View the result below

## API Endpoint
- **POST** `/api/calculate`
  - Request body:
    ```json
    {
      "num1": 10,
      "num2": 5,
      "operation": "add"
    }
    ```
  - Supported operations: `add`, `subtract`, `multiply`, `divide`
  - Response:
    ```json
    {
      "result": 15
    }
    ```

## Error Handling
- Division by zero validation
- Input validation
- Comprehensive error messages

## Technology Stack
- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
