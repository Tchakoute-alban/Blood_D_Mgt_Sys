
import { useState } from "react";

function DonorRegistration({ onRegister }) {

  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    email: "",
    phone: "",
    location: "",
    bloodGroup: "",
    availability: ""
  });

  // Updates the field the donor is typing in
  function handleChange(event) {

    const { name, value } = event.target;

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }));
  }

  // Handles form submission
  function handleSubmit(event) {

    event.preventDefault();

    const newDonor = {
      ...formData,
      name: `${formData.firstName} ${formData.surname}`
    };

    onRegister(newDonor);
  }

  return (
    <section className="panel">

      <h2>Donor Registration</h2>

      <form onSubmit={handleSubmit}>

        <label>First name</label>
        <input
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        <label>Surname</label>
        <input
          name="surname"
          value={formData.surname}
          onChange={handleChange}
          required
        />

        <label>Email address</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Phone number</label>
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Town or area</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <label>Blood group</label>
        <select
          name="bloodGroup"
          value={formData.bloodGroup}
          onChange={handleChange}
          required
        >
          <option value="">Choose blood group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>

        <label>Availability</label>
        <select
          name="availability"
          value={formData.availability}
          onChange={handleChange}
          required
        >
          <option value="">Choose availability</option>
          <option value="Available">Available to be contacted</option>
          <option value="Check first">Please check with me first</option>
        </select>

        <button type="submit">
          Register donor
        </button>

      </form>

    </section>
  );
}

export default DonorRegistration;
