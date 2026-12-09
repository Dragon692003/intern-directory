import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import SearchBar from "./components/SearchBar";

function App() {
  return (
    <div>
      <Header />
      <SummaryCard title="Total Profiles" count={10} />
      <SummaryCard title="Active" count={4} />
      <SummaryCard title="Pending" count={6} />
      <SearchBar />
    </div>
  );
}

export default App;