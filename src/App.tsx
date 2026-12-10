import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SummaryCard from "./components/SummaryCard";
import SearchBar from "./components/SearchBar";
import DataTable from "./components/DataTable";
import AddProfileForm from "./components/AddProfileForm";

const initialPeople = [
  { id: 1, name: "Asha Kumar", email: "asha@example.com" },
  { id: 2, name: "Ravi Shankar", email: "ravi@example.com" },
  { id: 3, name: "Meena Devi", email: "meena@example.com" },
];

function App() {
  const [people, setPeople] = useState(initialPeople);
  const [searchText, setSearchText] = useState("");

  const handleAddPerson = (name: string, email: string) => {
    const newPerson = { id: Date.now(), name, email };
    setPeople([...people, newPerson]);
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
      <DataTable people={filteredPeople} />
      <AddProfileForm onAdd={handleAddPerson} />
    </div>
  );
}

export default App;