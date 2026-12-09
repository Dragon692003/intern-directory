import { useState } from "react";

function SearchBar() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search by name or email"
      />
      <p>You typed: {text}</p>
    </div>
  );
}

export default SearchBar;