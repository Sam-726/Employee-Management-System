import React, { useEffect, useState } from "react";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Link } from "react-router-dom";
import axios from "axios";
import type { UserData, DecodedToken } from "../../../types";
import { jwtDecode } from "jwt-decode";
import { API_V1_URL } from "../../api/config";

const Profile: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode<DecodedToken>(token) : null;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_V1_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(response.data.data.user);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [token]);

  return (
    <main className="flex justify-center">
      <div className="card-surface max-w-4xl w-full p-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 text-center">
            <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-4xl font-bold text-white">
              {(userData?.name?.[0] || "S").toUpperCase()}
            </div>
            <h1 className="text-2xl font-bold text-slate-800">{userData?.name || "Sameer"}</h1>
            <p className="text-sm text-slate-400 mt-1">EMS By Sameer</p>
            <Link
              to={decoded ? `/edit/${decoded.userId}` : "#"}
              className="btn-primary mt-4 inline-flex"
            >
              Edit profile
            </Link>
          </div>

          <div className="md:w-2/3">
            <h2 className="text-lg font-semibold text-slate-800 mb-2">About</h2>
            <p className="text-slate-600 mb-6 rounded-xl bg-slate-50 p-4">
              {userData?.summary || "Summary goes here"}
            </p>

            <h2 className="text-lg font-semibold text-slate-800 mb-3">Contact</h2>
            <ul className="space-y-3 text-slate-700">
              <li className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <EmailIcon className="text-indigo-500" />
                {userData?.email || "Email goes here"}
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <PhoneIcon className="text-indigo-500" />
                {userData?.phone || "Phone number here"}
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <LocationOnIcon className="text-indigo-500" />
                {userData?.location || "Location here"}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;
