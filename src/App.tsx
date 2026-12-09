import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import SearchBar from "./components/SearchBar";
import DataTable from "./components/DataTable";

const samplePeople = [
  { id: 1, name: "Asha Kumar", email: "asha@example.com" },
  { id: 2, name: "Ravi Shankar", email: "ravi@example.com" },
  { id: 3, name: "Meena Devi", email: "meena@example.com" },
];

function App() {
  return (
    <div>
      <Header />
      <SummaryCard title="Total Profiles" count={3} />
      <SearchBar />
      <DataTable people={samplePeople} />
    </div>
  );
}

export default App;