import { useState } from "react";
import Home from "./Home";

function Addnewdoctor() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [salary, setSalary] = useState("");
  const [newdoctor, setNewdoctor] = useState(null);

  function handlesubmit(e) {
    e.preventDefault();

    const formdata = {
      id: Date.now(),
      name,
      age,
      gender,
      specialization,
      salary,
    };

    setNewdoctor(formdata);

    // Clear form
    setName("");
    setAge("");
    setGender("");
    setSpecialization("");
    setSalary("");

    console.log(formdata);
  }

  return (
    <div>
      <h1>Add new Doctor</h1>

      <form className="form-container" onSubmit={handlesubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          className="text-field"
          placeholder="Enter Doctor Name"
          required
        />

        <input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          type="number"
          className="text-field"
          placeholder="Enter Age"
          required
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          type="text"
          className="text-field"
          placeholder="Enter Specialization"
          required
        />

        <input
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          type="number"
          className="text-field"
          placeholder="Enter Salary"
          required
        />

        <button type="submit">Add Doctor</button>
      </form>

      <Home newdoctor={newdoctor} />
    </div>
  );
}

export default Addnewdoctor;