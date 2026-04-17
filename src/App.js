import React, { useState } from "react";

const memberships = ["Silver", "Gold", "Premium"];
const bookTypes = ["Fiction", "Non-Fiction", "Comics", "Educational"];
const plans = ["Monthly", "Quarterly", "Yearly"];

function App() {
  const [form, setForm] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    membership: "Gold",
    bookName: "",
    bookType: "Educational",
    plan: "Yearly"
  });

  const [data, setData] = useState([]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username || !form.phone || !form.email || !form.password || !form.bookName
    ) {
      alert("Please fill all fields");
      return;
    }
    const newUser = {
      ...form,
      id: Date.now()
    };

    setData([...data, newUser]);


    setForm({
      username: "",
      phone: "",
      email: "",
      password: "",
      membership: "Gold",
      bookName: "",
      bookType: "Educational",
      plan: "Yearly"
    });
  };

  return (
    <div style={{ width: "60%", margin: "auto" }}>
      <h1> Library Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        <br />

        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <br />

        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <br />

        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <br />

        <select name="membership" value={form.membership} onChange={handleChange}>
          {memberships.map(m => <option key={m}>{m}</option>)}
        </select>
        <br />

        <input name="bookName" placeholder="Book Name" value={form.bookName} onChange={handleChange} />
        <br />

        <select name="bookType" value={form.bookType} onChange={handleChange}>
          {bookTypes.map(b => <option key={b}>{b}</option>)}
        </select>
        <br />

        <select name="plan" value={form.plan} onChange={handleChange}>
          {plans.map(p => <option key={p}>{p}</option>)}
        </select>
        <br />

        <button type="submit">Register</button>
      </form>

      <h2> Registered Users</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Membership</th>
            <th>Book</th>
            <th>Type</th>
            <th>Plan</th>
          </tr>
        </thead>

        <tbody>
          {data.map((u) => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>{u.phone}</td>
              <td>{u.email}</td>
              <td>{u.membership}</td>
              <td>{u.bookName}</td>
              <td>{u.bookType}</td>
              <td>{u.plan}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;