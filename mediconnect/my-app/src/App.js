import { useState, useEffect } from "react";
import {
  getHospitals,
  getDoctorsByHospital,
  getDoctors,
} from "./Api";
import "./App.css";

export default function App() {
  const [role, setRole] = useState("patient");
  const [isSignup, setIsSignup] = useState(false);
  const [page, setPage] = useState("home");

  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    password: "",
  });

  useEffect(() => {
    if (page === "hospitals") {
      getHospitals().then(setHospitals);
    }
  }, [page]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.password) return alert("Fill all fields");

    if (role === "patient") {
      if (!isValidPhone(form.phone))
        return alert("Enter valid Indian phone");

      setPage("hospitals");
    } else {
      getDoctors().then(setDoctors);
      setPage("doctor");
    }
  };

  const selectHospital = async (name) => {
    setSelectedHospital(name);
    const data = await getDoctorsByHospital(name);
    setDoctors(data);
    setPage("doctors");
  };

  // ================= HOME =================
  if (page === "home") {
    return (
      <div className="hero">
        <h1>Your Health,<br />Our Priority</h1>
        <p>Book appointments with top doctors</p>

        <div className="cards">
          <div className="card" onClick={() => setRole("patient")}>
            👩‍⚕️ Register as Patient
          </div>

          <div className="card" onClick={() => setRole("doctor")}>
            👨‍⚕️ Register as Doctor
          </div>
        </div>

        <button onClick={() => setPage("auth")} className="btn">
          Sign In →
        </button>
      </div>
    );
  }

  // ================= AUTH =================
  if (page === "auth") {
    return (
      <div className="form-box">
        <h2>{isSignup ? "Sign Up" : "Login"}</h2>

        <button onClick={() => setIsSignup(!isSignup)} className="link">
          {isSignup ? "Already have account?" : "New user?"}
        </button>

        <form onSubmit={handleSubmit}>
          {isSignup && role === "patient" && (
            <>
              <input name="name" placeholder="Full Name" onChange={handleChange} />
              <input name="phone" placeholder="Phone" onChange={handleChange} />
              <input name="age" placeholder="Age" onChange={handleChange} />
              <select name="gender" onChange={handleChange}>
                <option>Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </>
          )}

          <input name="name" placeholder="Full Name" onChange={handleChange} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} />

          <button className="btn">
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>
      </div>
    );
  }

  // ================= HOSPITALS =================
  if (page === "hospitals") {
    return (
      <div className="container">
        <h2>Our Partner Hospitals</h2>

        <div className="grid">
          {hospitals.map((h) => (
            <div key={h.id} className="card" onClick={() => selectHospital(h.name)}>
              <h3>{h.name}</h3>
              <p>{h.address}</p>
              <p>⭐ {h.rating}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ================= DOCTORS =================
  if (page === "doctors") {
    return (
      <div className="container">
        <button onClick={() => setPage("hospitals")}>← Back</button>

        <h2>{selectedHospital}</h2>

        <div className="grid">
          {doctors.map((d) => (
            <div key={d.id} className="card">
              <h3>{d.name}</h3>
              <p>{d.specialty}</p>
              <p>₹{d.fee}</p>

              <div className="slots">
                {d.slots?.map((s, i) => (
                  <button key={i}>{s}</button>
                ))}
              </div>

              <button className="btn small">Book</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ================= DOCTOR =================
  if (page === "doctor") {
    return (
      <div className="container">
        <h2>Doctor Dashboard</h2>

        <div className="grid">
          {doctors.map((d) => (
            <div key={d.id} className="card">
              <h3>{d.name}</h3>
              <p>{d.hospitalName}</p>
              <p>{d.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
}