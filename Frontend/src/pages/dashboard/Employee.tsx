import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link, useParams } from "react-router-dom";
import type { EmployeeType } from "../../../types";
import { API_V1_URL } from "../../api/config";

const statusClass = (status?: string) => {
  switch (status) {
    case "Active":
      return "bg-emerald-50 text-emerald-700";
    case "OnLeave":
      return "bg-amber-50 text-amber-700";
    case "Inactive":
      return "bg-slate-100 text-slate-600";
    case "Left":
      return "bg-rose-50 text-rose-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
};

const Employee = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState<EmployeeType | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${API_V1_URL}/employees/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEmployee(response.data.data.employee);
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : String(error));
      }
    };
    fetchData();
  }, [id]);

  const joiningDate = employee?.dateOfJoining
    ? new Date(employee.dateOfJoining).toLocaleDateString()
    : "—";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card-surface overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-500 px-8 py-8 text-white">
          <p className="text-indigo-100 text-sm">Employee dossier</p>
          <h1 className="text-3xl font-bold mt-1">
            {employee ? `${employee.firstName} ${employee.lastName}` : "Loading..."}
          </h1>
          <div className="mt-3 flex flex-wrap gap-2 items-center">
            {employee?.status && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass(employee.status)}`}>
                {employee.status}
              </span>
            )}
            <span className="text-indigo-100 text-sm">{employee?.designation}</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 p-8">
          {[
            ["Email", employee?.email],
            ["Phone", employee?.phoneNumber],
            ["Department", employee?.department],
            ["Designation", employee?.designation],
            ["Date of joining", joiningDate],
            ["Current CTC", employee?.currentCTC != null ? `₹${employee.currentCTC}` : "—"],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">{label}</p>
              <p className="mt-1 text-slate-800 font-medium">{value || "—"}</p>
            </div>
          ))}
        </div>

        <div className="px-8 pb-8 flex gap-3">
          <Link to="/employees" className="btn-secondary">
            Back
          </Link>
          {id && (
            <Link to={`/employees/edit/${id}`} className="btn-primary">
              Edit employee
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Employee;
