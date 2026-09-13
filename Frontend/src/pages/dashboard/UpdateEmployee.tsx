import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { isValidPhoneNumber } from "libphonenumber-js";
import { API_V1_URL } from "../../api/config";

const UpdateEmployee = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setphoneNumber] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [status, setStatus] = useState("");
  const [dateOfJoining, setdateOfJoining] = useState("");
  const [currentCTC, setcurrentCTC] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${API_V1_URL}/employees/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = response.data.data.employee;
        setDepartment(data.department);
        setEmail(data.email);
        setFirstName(data.firstName);
        setLastName(data.lastName);
        setStatus(data.status);
        setdateOfJoining(data.dateOfJoining?.slice?.(0, 10) || data.dateOfJoining);
        setDesignation(data.designation);
        setcurrentCTC(data.currentCTC);
        setphoneNumber(data.phoneNumber);
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : "Unable to load employee");
      }
    };
    fetchData();
  }, [id]);

  const updateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formattedPhone = `+91${phoneNumber}`;
      if (!isValidPhoneNumber(formattedPhone)) {
        toast.error("Please enter a valid Indian phone number");
        return;
      }
      const token = localStorage.getItem("token");
      await axios.put(
        `${API_V1_URL}/employees/${id}`,
        {
          firstName,
          lastName,
          email,
          designation,
          department,
          currentCTC,
          status,
          phoneNumber,
          dateOfJoining,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Employee updated");
      navigate(`/employees/${id}`);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Unable to update employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex justify-center">
      <form className="w-full max-w-3xl card-surface p-8" onSubmit={updateEmployee}>
        <h1 className="text-2xl font-bold text-slate-800 mb-1">Update employee</h1>
        <p className="text-sm text-slate-500 mb-6">Edit details and save changes.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="first-name" className="field-label">First name</label>
            <input id="first-name" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Jane" className="field-input" />
          </div>
          <div>
            <label htmlFor="last-name" className="field-label">Last name</label>
            <input id="last-name" type="text" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} className="field-input" />
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@gmail.com" className="field-input" />
          </div>
          <div>
            <label htmlFor="phoneNumber-number" className="field-label">Phone number</label>
            <input id="phoneNumber-number" type="text" placeholder="Phone number" value={phoneNumber} onChange={(e) => setphoneNumber(e.target.value)} className="field-input" />
          </div>
          <div>
            <label htmlFor="department" className="field-label">Department</label>
            <select id="department" className="field-input" value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">Select department</option>
              <option value="HR">HR</option>
              <option value="Sales">Sales</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>
          <div>
            <label htmlFor="designation" className="field-label">Designation</label>
            <input id="designation" type="text" value={designation} onChange={(e) => setDesignation(e.target.value)} placeholder="Full-Stack Developer" className="field-input" />
          </div>
          <div>
            <label htmlFor="status" className="field-label">Status</label>
            <select id="status" value={status} onChange={(e) => setStatus(e.target.value)} className="field-input">
              <option value="">Select status</option>
              <option value="Active">Active</option>
              <option value="OnLeave">OnLeave</option>
              <option value="Inactive">Inactive</option>
              <option value="Left">Left</option>
            </select>
          </div>
          <div>
            <label htmlFor="date" className="field-label">Date of joining</label>
            <input id="date" type="date" value={dateOfJoining} onChange={(e) => setdateOfJoining(e.target.value)} className="field-input" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="currentCTC" className="field-label">Current CTC</label>
            <input id="currentCTC" type="number" placeholder="500000" value={currentCTC} onChange={(e) => setcurrentCTC(e.target.value)} className="field-input" />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full mt-6 py-3 disabled:opacity-60">
          {loading ? "Saving..." : "Update employee"}
        </button>
      </form>
    </main>
  );
};

export default UpdateEmployee;
