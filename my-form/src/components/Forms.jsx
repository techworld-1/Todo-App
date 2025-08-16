import { useState } from 'react';

function Forms() {
  const [details, setDetails] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  // generic onChange handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", details);
    // reset fields
    setDetails({ firstName: "", lastName: "", email: "" });
  };

  const handleDelete = () => {
    setDetails({ firstName: "", lastName: "", email: "" });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>Form</h1>

        <div>
          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            value={details.firstName}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <br />

        <div>
          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            value={details.lastName}
            onChange={handleChange}
            placeholder="Enter your last name"
          />
        </div>

        <br />

        <div>
          <label>Email:</label>
          <input
            type="text"
            name="email"
            value={details.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>

      <div
        style={{
          border: "1px solid #aaa",
          borderRadius: "10px",
          padding: "20px",
          background: "#f9f9f9",
          marginTop: "20px",
        }}
      >
        <h3>Form Details</h3>
        <p>
          <strong>First Name:</strong> {details.firstName}
        </p>
        <p>
          <strong>Last Name:</strong> {details.lastName}
        </p>
        <p>
          <strong>Email:</strong> {details.email}
        </p>
      </div>

      <button onClick={handleDelete} style={{ marginTop: "10px" }}>
        Delete
      </button>
    </div>
  );
}

export default Forms;
