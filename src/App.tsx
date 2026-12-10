import { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SummaryCard from "./components/SummaryCard";
import SearchBar from "./components/SearchBar";
import DataTable, { type Person } from "./components/DataTable";
import AddProfileForm from "./components/AddProfileForm";

const initialPeople: Person[] = [
  { id: 1, name: "Asha Kumar", email: "asha@example.com" },
  { id: 2, name: "Ravi Shankar", email: "ravi@example.com" },
  { id: 3, name: "Meena Devi", email: "meena@example.com" },
];

function App() {
  const [people, setPeople] = useState<Person[]>(initialPeople);
  const [searchText, setSearchText] = useState("");
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);

  useEffect(() => {
    document.title = `Intern Directory (${people.length})`;
  }, [people]);

  const handleSavePerson = (name: string, email: string) => {
    if (editingPerson) {
      setPeople(
        people.map((person) =>
          person.id === editingPerson.id ? { ...person, name, email } : person
        )
      );
      setEditingPerson(null);
    } else {
      const newPerson = { id: Date.now(), name, email };
      setPeople([...people, newPerson]);
    }
  };

  const filteredPeople = people.filter(
    (person) =>
      person.name.toLowerCase().includes(searchText.toLowerCase()) ||
      person.email.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div>
      <Header />
      <Sidebar />
      <SummaryCard title="Total Profiles" count={people.length} />
      <SearchBar value={searchText} onChange={setSearchText} />
      <DataTable people={filteredPeople} onEdit={setEditingPerson} />
      <AddProfileForm
        onSave={handleSavePerson}
        onCancel={() => setEditingPerson(null)}
        editingPerson={editingPerson}
      />
    </div>
  );
}

export default App;