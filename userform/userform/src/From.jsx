import React from "react";
import axios from "axios";

const From = () => {

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/submit",
        formData
      );

      console.log("Data saved:", res.data);

      alert("User registered successfully");

      setFormData({
        name: "",
        email: "",
        password: ""
      });

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>

        <label>Name:</label>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />

        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />

        <br /><br />

        <label>Password:</label>
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        <br /><br />

        <button type="submit">Submit</button>

      </form>
    </div>
  );
};

export default From;