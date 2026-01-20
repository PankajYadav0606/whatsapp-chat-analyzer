function ActiveUsers({ users }) {
  if (users.length === 0) {
    return <p>No users were active for 4 days.</p>;
  }

  return (
    <div>
      <h3>Users active for 4 days (last 7 days)</h3>
      <ul>
        {users.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

export default ActiveUsers;
