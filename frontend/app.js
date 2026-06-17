const express = require('express');
const app = express();
const axios = require('axios');

app.set('view engine', 'ejs');

const URL = process.env.BACKEND_URL || 'http://backend:8000/api';

app.get('/', async (req, res) => {
  try {
    const response = await axios.get(URL);

    res.render('index', {
      response: response.data.data
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(3000, () => {
  console.log('Frontend running on port 3000');
});