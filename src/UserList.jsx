import axios from 'axios';
import { useEffect, useState } from 'react';

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setListOfUser(response.data);
        setErrorMessage('');
      })
      .catch(() => {
        setErrorMessage('Unable to load users. Please try again later.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <section className="user-section">
      <div className="section-heading">
        <p className="eyebrow">JSONPlaceholder API</p>
        <h1>User Directory</h1>
        <p className="intro">
          A simple React checkpoint app that fetches and displays users with Axios.
        </p>
      </div>

      {isLoading && <p className="status">Loading users...</p>}
      {errorMessage && <p className="status status-error">{errorMessage}</p>}

      <div className="user-grid">
        {listOfUser.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="avatar">{user.name.charAt(0)}</div>
            <div>
              <h2>{user.name}</h2>
              <p className="username">@{user.username}</p>
              <p>{user.email}</p>
              <p>{user.phone}</p>
              <p className="company">{user.company.name}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UserList;
