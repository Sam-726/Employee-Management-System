import PeopleOutlineRoundedIcon from "@mui/icons-material/PeopleOutlineRounded";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import CustomBarChart from "../../components/Dashboard/CustomBarChart";
import CustomPieChart from "../../components/Dashboard/CustomPieChart";
import EmployeeTable from "../../components/Dashboard/DataTable";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import type { EmployeeType } from "../../../types";
import { API_V1_URL } from "../../api/config";

export const Dashboard = () => {
  const [numberOfEmployees, setNumberOfEmployees] = useState(0);
  const [activeEmployees, setActiveEmployees] = useState(0);
  const [unactiveEmployees, setUnactiveEmployees] = useState(0);

  const filters = useMemo(() => ({}), []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_V1_URL}/employees/`);
        const employees: EmployeeType[] = response.data.data.employees;
        setNumberOfEmployees(employees.length);

        let active = 0;
        let inActive = 0;

        employees.forEach((emp) => {
          const status = emp.status?.toLowerCase();
          if (status === "active") active += 1;
          else if (status === "inactive") inActive += 1;
        });

        setActiveEmployees(active);
        setUnactiveEmployees(inActive);
      } catch (error) {
        alert(error);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="grid grid-cols-12 gap-6">
      <div className="sm:col-span-4 col-span-12">
        <Card
          title="Total Employees"
          value={numberOfEmployees}
          icon={<PeopleOutlineRoundedIcon />}
          tone="indigo"
        />
      </div>
      <div className="sm:col-span-4 col-span-12">
        <Card
          title="Active Employees"
          value={activeEmployees}
          icon={<CheckCircleIcon />}
          tone="emerald"
        />
      </div>
      <div className="sm:col-span-4 col-span-12">
        <Card
          title="Inactive Employees"
          value={unactiveEmployees}
          icon={<RemoveCircleIcon />}
          tone="rose"
        />
      </div>

      <div className="sm:col-span-8 col-span-12 card-surface p-5">
        <CustomBarChart />
      </div>
      <div className="sm:col-span-4 col-span-12 card-surface p-5">
        <h2 className="text-lg font-semibold text-slate-800 mb-2">Department mix</h2>
        <CustomPieChart />
      </div>

      <div className="col-span-12 card-surface p-5">
        <h1 className="text-xl font-semibold text-slate-800 mb-4">Recent employees</h1>
        <EmployeeTable filters={filters} search="" />
      </div>
    </main>
  );
};

const tones = {
  indigo: "bg-indigo-50 text-indigo-600",
  emerald: "bg-emerald-50 text-emerald-600",
  rose: "bg-rose-50 text-rose-600",
};

const Card = ({
  title,
  icon,
  value,
  tone,
}: {
  title: string;
  icon: React.ReactNode;
  value: string | number;
  tone: keyof typeof tones;
}) => {
  return (
    <div className="card-surface p-5 flex items-center gap-4 transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className={`${tones[tone]} p-3 rounded-2xl`}>{icon}</div>
      <div>
        <h2 className="text-sm text-slate-400 font-semibold">{title}</h2>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
};
