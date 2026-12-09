interface SearchBarProps {
  value: string;
  onChange: (text: string) => void;
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by name or email"
    />
  );
}

export default SearchBar;