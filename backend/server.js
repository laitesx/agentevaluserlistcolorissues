const express = require('express');
const app = express();
const port = 8080;
const cors = require ('cors');

app.use(cors());

// Just simulate users for this; in a real application we'd have a database.
// We're just testing some stuff here so this will do.
const users = [{
    'userId': 0,
    'firstName': 'Eustace',
    'lastName': 'Lobsters',
    'occupation': 'Owner',
    'address': '157 Place St.',
    'city': 'Pittsburgh',
    'state': 'PA',
    'zip': '15219',
    'email': 'elobsters@example.com',
    'roles': ['admin', 'moderator', 'regular_user']
}, {
    'userId': 1,
    'firstName': 'Leonard',
    'lastName': 'Justice',
    'occupation': '"Legal"',
    'address': '900 Street Rd.',
    'city': 'Pittsburgh',
    'state': 'PA',
    'zip': '15219',
    'email': 'ljustice@example.com',
    'roles': ['moderator', 'regular_user']
}, {
    'userId': 2,
    'firstName': 'Muriel',
    'lastName': 'Container',
    'occupation': 'Baker',
    'address': '111 First St.',
    'city': 'Iowa City',
    'state': 'Iowa',
    'zip': '52246',
    'email': 'mcontainer@example.com',
    'roles': ['regular_user']
}, {
    'userId': 3,
    'firstName': 'Gregory',
    'lastName': 'Maximus',
    'occupation': 'Warlord',
    'address': '555 Five Fv.',
    'city': 'Iowa City',
    'state': 'Iowa',
    'zip': '52246',
    'email': 'gmaximus@example.com',
    'roles': ['new_user']
}, {
    'userId': 4,
    'firstName': 'Magnus',
    'lastName': 'the Questionable',
    'occupation': 'Banned',
    'address': '23 Steel Ave.',
    'city': 'Pittsburgh',
    'state': 'PA',
    'zip': '15219',
    'email': 'mquestionable@example.com',
    'roles': ['new_user', 'banned']
}];

const roles = {
    'admin': {
        'roleId': 0,
        'role': 'admin',
        'displayName': 'Administrator',
        'color': '#EEE9E9'
    },
    'moderator': {
        'roleId': 1,
        'role': 'moderator',
        'displayName': 'Moderator',
        'color': '#EEE9E9'
    },
    'regular_user': {
        'roleId': 2,
        'role': 'regular_user',
        'displayName': 'Regular User',
        'color': '#ADFF2F'
    },
    'new_user': {
        'roleId': 3,
        'role': 'new_user',
        'displayName': 'New User',
        'color': '#ADFF2F'
    },
    'banned': {
        'roleId': 4,
        'role': 'banned',
        'displayName': 'Banned User',
        'color': '#EEE9E9'
    }
};

app.get('/', (req, res) => {
    res.send('{"thing": "thing"}');
});

app.get('/users/list', (req, res) => {
    res.send(users);
});

// Just simulating this for now. A real application would use a database.
app.get('/users/user/:id', (req, res) => {
    const id = req.params.id;
    res.send(users[id]);
});

app.get('/roles/list', (req, res) => {
    res.send(roles);
})

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
