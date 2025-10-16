import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);

  function User({ user }) {
    return <div>
      <ul key={ user.userId } >
        <li>
          <div>Name: { user.firstName } { user.lastName }</div>
          <div>Occupation: { user.occupation }</div>
          <div>Email: { user.email }</div>
          <div>Address</div>
          <div>{ user.address }</div>
          <div>{ user.city } { user.state } { user.zip }</div>
          <div>Roles</div>
          <ul>{user.roles.map( role => (<Role role={ role } />))}</ul>
        </li>
        <li><br/></li>
      </ul>
    </div>
  }

  function Role({ role }) {
    var role_style = { background: roles[role]['color'] };

    return <li><div style={ role_style }>{ roles[role]['displayName'] }</div></li>;
  }

  useEffect(() => {
    fetch('http://localhost:8080/users/list').then(response => response.json()).then(data => { setUsers(data); });
    fetch('http://localhost:8080/roles/list').then(response => response.json()).then(data => { setRoles(data); });
  }, []);

  return (
    <div className="App">
      <div id="usersBox">
        <ul>
          { users.map(user => (
              <User user={ user } />
          ))}
        </ul>
      </div>
      <div id="displayUserBox"></div>
    </div>
  );
}

export default App;
