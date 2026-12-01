import { memo } from "react";
import "./searchbar.scss";
import { Search } from "lucide-react";
import { Input } from "antd";

interface SearchBarProps {
  searchText: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
}

// Searchbar component
const SearchBar = memo(({ searchText, onSearchChange, placeholder = "Search by path or method (e.g., /api/users)" }: SearchBarProps) => {

  return (
    <div className="searchbar-container">
      <div className="search-box">
        <Input
          prefix={<Search className="search-icon" size={18} />}
          placeholder={placeholder}
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          className="antd-search-input"
        />
      </div>
    </div>
  );
});

export default SearchBar;
