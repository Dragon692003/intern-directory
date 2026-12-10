import { useState, useEffect } from "react";
import type { Person } from "./DataTable";

interface AddProfileFormProps {
  onSave: (name: string, email: string) => void;
  onCancel: () => void;
  editingPerson: Person | null;
}

function AddProfileForm({ onSave, onCancel, editingPerson }: AddProfileFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    if (editingPerson) {
      setName(editingPerson.name);
      setEmail(editingPerson.email);
    }
  }, [editingPerson]);

  const clearForm = () => {
    setName("");
    setEmail("");
    setNameError("");
    setEmailError("");
  };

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
      onSave(name.trim(), email.trim());
      clearForm();
    }
  };

  const handleCancel = () => {
    clearForm();
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingPerson ? "Edit Profile" : "Add Profile"}</h2>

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

      <button type="submit">{editingPerson ? "Save Changes" : "Add"}</button>
      {editingPerson && (
        <button type="button" onClick={handleCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default AddProfileForm;