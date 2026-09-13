import React, { useState, useEffect } from "react";
import { dropdownConfig } from "../../../constant/index";

const FilterDropdowns: React.FC<{
  onChange: (filters: Record<string, string[]>) => void;
}> = ({ onChange }) => {
  const [selectedValues, setSelectedValues] = useState<Record<string, string[]>>({});
  const [searchValues, setSearchValues] = useState<Record<string, string>>({});
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    onChange(selectedValues);
  }, [selectedValues, onChange]);

  const toggleValue = (name: string, value: string) => {
    setSelectedValues((prev) => {
      const current = prev[name] || [];
      return {
        ...prev,
        [name]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      };
    });
  };

  const handleClearSearch = (name: string) => {
    setSearchValues((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSearchChange = (name: string, value: string) => {
    setSearchValues((prev) => ({ ...prev, [name]: value }));
  };

  const getFilteredItems = (dropdown: (typeof dropdownConfig)[0]) => {
    const search = searchValues[dropdown.name] || "";
    return dropdown.items.filter((item) =>
      item.label.toLowerCase().includes(search.toLowerCase())
    );
  };

  return (
    <form className="w-full" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-wrap items-start gap-2 mb-3">
        {dropdownConfig.map((dropdown) => (
          <div key={dropdown.name} className="relative w-full md:w-auto">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === dropdown.name ? null : dropdown.name)
              }
              className="inline-flex justify-between w-full md:w-48 px-3 py-2.5 text-sm text-slate-600 bg-white border border-slate-200 rounded-xl hover:border-indigo-300"
            >
              <span className="truncate mx-2">
                {selectedValues[dropdown.name]?.length
                  ? `${dropdown.label}: ${selectedValues[dropdown.name].length}`
                  : dropdown.label}
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M6.293 9.293a1 1 0 011.414 0L10 11.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {openDropdown === dropdown.name && (
              <div className="absolute z-10 w-full mt-2 rounded-xl bg-white border border-slate-200 shadow-lg">
                <div className="relative">
                  <input
                    className="block w-full px-4 py-2 text-slate-800 rounded-t-xl border-b border-slate-100"
                    type="text"
                    placeholder={`Search ${dropdown.label.toLowerCase()}`}
                    value={searchValues[dropdown.name] || ""}
                    onChange={(e) => handleSearchChange(dropdown.name, e.target.value)}
                  />
                  {searchValues[dropdown.name] && (
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
                      onClick={() => handleClearSearch(dropdown.name)}
                    >
                      ×
                    </button>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto">
                  {getFilteredItems(dropdown).map((item) => (
                    <div
                      key={item.value}
                      className={`block px-4 py-2 text-slate-700 hover:bg-indigo-50 cursor-pointer ${
                        selectedValues[dropdown.name]?.includes(item.value)
                          ? "bg-indigo-50"
                          : "bg-white"
                      }`}
                      onClick={() => toggleValue(dropdown.name, item.value)}
                    >
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedValues[dropdown.name]?.includes(item.value) || false}
                          onChange={() => toggleValue(dropdown.name, item.value)}
                        />
                        <span>{item.label}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {dropdownConfig.map((dropdown) =>
          selectedValues[dropdown.name]?.map((value) => {
            const label = dropdown.items.find((i) => i.value === value)?.label || value;
            return (
              <span
                key={value}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-50 text-indigo-700"
              >
                {label}
                <button
                  type="button"
                  className="ml-2 hover:text-indigo-900"
                  onClick={() => toggleValue(dropdown.name, value)}
                >
                  ×
                </button>
              </span>
            );
          })
        )}
      </div>
    </form>
  );
};

export default FilterDropdowns;
