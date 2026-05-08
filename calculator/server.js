const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(express.json());

// Serve static files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint for calculator operations
app.post('/api/calculate', (req, res) => {
  const { num1, num2, operation } = req.body;
  let result;

  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  if (isNaN(n1) || isNaN(n2)) {
    return res.status(400).json({ error: 'Invalid numbers' });
  }

  switch (operation) {
    case 'add':
      result = n1 + n2;
      break;
    case 'subtract':
      result = n1 - n2;
      break;
    case 'multiply':
      result = n1 * n2;
      break;
    case 'divide':
      if (n2 === 0) {
        return res.status(400).json({ error: 'Division by zero' });
      }
      result = n1 / n2;
      break;
    default:
      return res.status(400).json({ error: 'Invalid operation' });
  }

  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`Calculator app running at http://localhost:${PORT}`);
});
