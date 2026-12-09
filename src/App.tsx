import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SummaryCard from "./components/SummaryCard";
import SearchBar from "./components/SearchBar";
import DataTable from "./components/DataTable";

const samplePeople = [
  { id: 1, name: "Asha Kumar", email: "asha@example.com" },
  { id: 2, name: "Ravi Shankar", email: "ravi@example.com" },
  { id: 3, name: "Meena Devi", email: "meena@example.com" },
];

function App() {
  const [searchText, setSearchText] = useState("");

  const filteredPeople = samplePeople.filter(
    (person) =>
      person.name.toLowerCase().includes(searchText.toLowerCase()) ||
      person.email.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div>
      <Header />
      <Sidebar />
      <SummaryCard title="Total Profiles" count={samplePeople.length} />
      <SearchBar value={searchText} onChange={setSearchText} />
      <DataTable people={filteredPeople} />
    </div>
  );
}

export default App;