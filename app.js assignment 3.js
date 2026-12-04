const express = require('express');
const fs = require('fs/promises');

const app = express();

app.use(express.json());

const FILE = './users.json';


async function readUsers() {
    const data = await fs.readFile(FILE, 'utf8');
    return JSON.parse(data);
}


async function writeUsers(users) {
    await fs.writeFile(FILE, JSON.stringify(users, null, 2));
}


app.post('/user', async (req, res) => {
    try {
        const users = await readUsers();

        const { name, age, email } = req.body;

        const emailExists = users.some(
            user => user.email.toLowerCase() === email.toLowerCase()
        );

        if (emailExists) {
            return res.json({ message: 'Email already exists.' });
        }

        const newUser = {
            id: users.length
                ? Math.max(...users.map(user => user.id)) + 1
                : 1,
            name,
            age,
            email
        };

        users.push(newUser);

        await writeUsers(users);

        res.json({ message: 'User added successfully.' });

    } catch (error) {
        res.status(500).json({ message: 'Server error.' });
    }
});



