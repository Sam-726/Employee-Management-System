import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchEmployees } from "../../api/Employees";
import axios from "axios";
import { API_V1_URL } from "../../api/config";

const ITEMS_PER_PAGE = 8;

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

const initials = (first?: string, last?: string) =>
  `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase() || "?";

const EmployeeTable: React.FC<{ filters?: Record<string, string[]>; search: string }> = ({
  filters = {},
  search = "",
}) => {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const {
    data: employees = [],
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["employee", filters, search],
    queryFn: ({ signal }) => fetchEmployees(filters, signal, search),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`${API_V1_URL}/employees/${id}`);
    },
    onSuccess: () => {
      toast.success("Employee deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["employee"] });
    },
    onError: () => {
      toast.error("Failed deleting employee");
    },
  });

  const deleteEmployee = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    deleteMutation.mutate(id);
  };

  const totalPages = Math.max(1, Math.ceil(employees.length / ITEMS_PER_PAGE));
  const currentPageData = useMemo(
    () => employees.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE),
    [employees, page]
  );

  const isAllSelected =
    currentPageData.length > 0 && currentPageData.every((emp) => selected.has(emp._id));

  const toggleSelectAll = () => {
    const updated = new Set(selected);
    if (isAllSelected) {
      currentPageData.forEach((emp) => updated.delete(emp._id));
    } else {
      currentPageData.forEach((emp) => updated.add(emp._id));
    }
    setSelected(updated);
  };

  const toggleSelectOne = (id: string) => {
    const updated = new Set(selected);
    updated.has(id) ? updated.delete(id) : updated.add(id);
    setSelected(updated);
  };

  if (isLoading) return <div className="p-6 text-slate-500">Loading employees...</div>;
  if (isError) return <div className="p-6 text-rose-500">Failed to load employees.</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
            <th className="px-4 py-3">
              <input type="checkbox" checked={isAllSelected} onChange={toggleSelectAll} />
            </th>
            {["Name", "Title", "Status", "Phone", "Email", "Actions"].map((header) => (
              <th key={header} className="px-4 py-3">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentPageData.map((employee) => (
            <tr key={employee._id} className="border-t border-slate-100 hover:bg-slate-50/80">
              <td className="px-4 py-4">
                <input
                  type="checkbox"
                  checked={selected.has(employee._id)}
                  onChange={() => toggleSelectOne(employee._id)}
                />
              </td>
              <td className="px-4 py-4">
                <Link to={`/employees/${employee._id}`} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-600">
                    {initials(employee.firstName, employee.lastName)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-800">
                      {employee.firstName} {employee.lastName}
                    </span>
                    <span className="block text-xs text-slate-400">{employee.email}</span>
                  </span>
                </Link>
              </td>
              <td className="px-4 py-4">
                <div className="text-sm text-slate-800">{employee.designation}</div>
                <div className="text-xs text-slate-400">{employee.department}</div>
              </td>
              <td className="px-4 py-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusClass(employee.status)}`}>
                  {employee.status}
                </span>
              </td>
              <td className="px-4 py-4 text-sm text-slate-500">{employee.phoneNumber}</td>
              <td className="px-4 py-4 text-sm text-slate-500">{employee.email}</td>
              <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                <Link to={`/employees/${employee._id}`} className="text-slate-500 hover:text-indigo-600 mr-3">
                  View
                </Link>
                <Link
                  to={`/employees/edit/${employee._id}`}
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  Edit
                </Link>
                <button
                  onClick={() => deleteEmployee(employee._id)}
                  className="ml-3 text-rose-600 hover:text-rose-800"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between mt-4 px-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="btn-secondary py-1.5 px-3 disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-sm text-slate-500">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="btn-secondary py-1.5 px-3 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default React.memo(EmployeeTable);
