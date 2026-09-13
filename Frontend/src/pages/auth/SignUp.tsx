import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { isValidPhoneNumber } from "libphonenumber-js";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import BadgeIcon from "@mui/icons-material/Badge";
import { API_V1_URL } from "../../api/config";

const SignUp: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formattedPhone = `+91${phone}`;
      if (!isValidPhoneNumber(formattedPhone)) {
        toast.error("Please enter a valid Indian phone number");
        return;
      }

      const response = await axios.post(
        `${API_V1_URL}/auth/sign-up`,
        { name, password, email, phone, summary, location }
      );
      const token = response.data.data.token;

      if (token) {
        localStorage.setItem("token", token);
        toast.success("Signed up successfully");
        navigate("/");
      } else {
        toast.error("Token not received from server");
      }

      setEmail("");
      setLocation("");
      setName("");
      setPassword("");
      setSummary("");
      setPhone("");
    } catch (error: unknown) {
      if (axios.isAxiosError<{ error?: string }>(error)) {
        if (error.response?.status === 409) {
          toast.warning("Email is already registered");
        } else {
          toast.error(error.response?.data?.error || "Error signing up");
        }
      } else {
        toast.error("Error signing up");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-5">
      <form className="w-full max-w-2xl card-surface p-8" onSubmit={handleSubmit}>
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white">
            <BadgeIcon fontSize="small" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-indigo-600 uppercase">Portal</p>
            <h1 className="text-xl font-bold text-slate-800 leading-none">EMS By Sameer</h1>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900">Create your account</h2>
        <p className="text-sm text-slate-500 mt-1 mb-6">Join the employee management portal.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="first-name" className="field-label">Name</label>
            <input
              id="first-name"
              type="text"
              placeholder="Sameer"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field-input"
            />
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input
              id="email"
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="field-input"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="password" className="field-label">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="******************"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field-input pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="phone" className="field-label">Phone Number</label>
            <input
              id="phone"
              type="text"
              placeholder="8688284092"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="field-input"
            />
          </div>
          <div>
            <label htmlFor="location" className="field-label">Location</label>
            <input
              id="location"
              type="text"
              placeholder="Hyderabad, India"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="summary" className="field-label">Summary</label>
            <textarea
              id="summary"
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Frontend developer improving user interfaces"
              className="field-input min-h-24"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full mt-6 py-3 disabled:opacity-60">
          {loading ? "Creating account..." : "Create account"}
        </button>
        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/sign-in" className="font-semibold text-indigo-600 hover:text-indigo-500">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
};

export default SignUp;
