import { useState } from "react";

interface AddProfileFormProps {
  onAdd: (name: string, email: string) => void;
}

function AddProfileForm({ onAdd }: AddProfileFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let isValid = true;

    if (name.trim() === "") {
      setNameError("Name cannot be empty");
      isValid = false;
    } else {
      setNameError("");
    }

    if (!email.includes("@")) {
      setEmailError("Email must contain @");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (isValid) {
      onAdd(name.trim(), email.trim());
      setName("");
      setEmail("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Profile</h2>

      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
        {nameError && <p style={{ color: "red" }}>{nameError}</p>}
      </div>

      <div>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />
        {emailError && <p style={{ color: "red" }}>{emailError}</p>}
      </div>

      <button type="submit">Add</button>
    </form>
  );
}

export default AddProfileForm;