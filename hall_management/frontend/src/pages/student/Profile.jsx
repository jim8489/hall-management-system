import { useAuth } from "../../contexts/AuthContext";
import { useEffect, useState } from "react";
import { StudentAPI } from "../../api/api";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    StudentAPI.profile().then(res => setProfile(res.data));
  }, []);

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="page">
      <div className="card flex gap-6 items-center">
        <img src={profile.photo} className="w-28 h-28 rounded-full"/>
        <div>
          <h3 className="text-xl font-semibold">{profile.name}</h3>
          <div className="text-sm text-slate-600">Student ID: {profile.student_id}</div>
          <div className="text-sm text-slate-600">Department: {profile.department}</div>
          <div className="text-sm text-slate-600">Session: {profile.session}</div>
          <div className="text-sm text-slate-600">Email: {profile.email}</div>
          <div className="text-sm text-slate-600">Room: {profile.room_number || "Not assigned"}</div>
        </div>
      </div>
    </div>
  );
}
