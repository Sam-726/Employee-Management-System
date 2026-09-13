import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { isValidPhoneNumber } from "libphonenumber-js";
import { API_V1_URL } from "../../api/config";

const EditProfile: React.FC = () => {
  const [name, setName] = useState("Sameer");
  const [email, setEmail] = useState("example@gmail.com");
  const [location, setLocation] = useState("Hyderabad");
  const [summary, setSummary] = useState("Summary section");
  const [phone, setPhone] = useState("9267899261");
  const [loading, setLoading] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_V1_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const userData = response.data.data.user;
        setName(userData.name);
        setEmail(userData.email);
        setLocation(userData.location);
        setSummary(userData.summary);
        setPhone(userData.phone);
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : String(error));
      }
    };

    fetchData();
  }, []);

  const submitData = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formattedPhone = `+91${phone}`;
      if (!isValidPhoneNumber(formattedPhone)) {
        toast.error("Please enter a valid Indian phone number");
        return;
      }
      await axios.put(`${API_V1_URL}/users/${id}`, {
        name,
        email,
        location,
        summary,
        phone,
      });
      toast.success("Profile updated successfully");
      navigate(`/profile`);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Unable to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex justify-center">
      <form className="w-full max-w-2xl card-surface p-8" onSubmit={submitData}>
        <h1 className="text-2xl font-bold text-slate-800 mb-1">Edit your profile</h1>
        <p className="text-sm text-slate-500 mb-6">Keep your contact details up to date.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="Name" className="field-label">Name</label>
            <input id="Name" value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Sameer" className="field-input" />
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@gmail.com" className="field-input" />
          </div>
          <div>
            <label htmlFor="location" className="field-label">Location</label>
            <input id="location" type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Hyderabad, India" className="field-input" />
          </div>
          <div>
            <label htmlFor="phone" className="field-label">Phone</label>
            <input id="phone" type="text" placeholder="9234788751" value={phone} onChange={(e) => setPhone(e.target.value)} className="field-input" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="summary" className="field-label">Summary</label>
            <textarea
              id="summary"
              placeholder="Frontend developer improving user interfaces"
              className="field-input min-h-24"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full mt-6 py-3 disabled:opacity-60">
          {loading ? "Saving..." : "Save changes"}
        </button>
      </form>
    </main>
  );
};

export default EditProfile;
