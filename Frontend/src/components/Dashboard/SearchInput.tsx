import { useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";

interface SearchInputProps {
  onSearch: (value: string) => void;
}

const SearchInput = ({ onSearch }: SearchInputProps) => {
  const [input, setInput] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(input);
    }, 500);

    return () => clearTimeout(timeout);
  }, [input, onSearch]);

  return (
    <div className="relative w-full md:w-64">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
      <input
        name="search"
        type="text"
        placeholder="Search employees..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="field-input search-input pl-10"
      />
    </div>
  );
};

export default SearchInput;
