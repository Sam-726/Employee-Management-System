import AddIcon from "@mui/icons-material/Add";
import FilterDropdowns from "./Search";
import { Link } from "react-router-dom";
import EmployeeTable from "../../components/Dashboard/DataTable";
import { useState } from "react";
import BasicModal from "../../components/Dashboard/Modal";
import SearchInput from "../../components/Dashboard/SearchInput";

const Employees = () => {
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [search, setSearch] = useState("");
  return (
    <main>
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-5">
        <div className="flex flex-wrap gap-3">
          <Link to={"/add-employee"} className="btn-primary">
            Add Employee <AddIcon fontSize="small" />
          </Link>
          <BasicModal />
        </div>
        <div className="flex flex-col md:flex-row gap-3 w-full xl:w-auto items-start md:items-center">
          <SearchInput onSearch={setSearch} />
          <FilterDropdowns onChange={setFilters} />
        </div>
      </div>
      <div className="card-surface p-4">
        <EmployeeTable filters={filters} search={search} />
      </div>
    </main>
  );
};

export default Employees;
