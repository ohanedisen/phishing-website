const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/submit', (req, res) => {
    const { username, password } = req.body;
    const cookies = req.cookies;

    // Save the login information and cookies to a file
    const loginInfo = `Username: ${username}, Password: ${password}, Cookies: ${JSON.stringify(cookies)}\n`;
    fs.appendFile('login_info.txt', loginInfo, (err) => {
        if (err) {
            res.status(500).send('Error saving login information.');
        } else {
            res.send('Login submitted successfully!');
        }
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
