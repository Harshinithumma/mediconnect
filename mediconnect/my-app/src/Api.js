const API = "http://localhost:8080/api";

// GET hospitals
export const getHospitals = async () => {
  const res = await fetch(`${API}/hospitals`);
  return res.json();
};

// GET doctors
export const getDoctors = async () => {
  const res = await fetch(`${API}/doctors`);
  return res.json();
};

// GET doctors by hospital
export const getDoctorsByHospital = async (name) => {
  const res = await fetch(`${API}/doctors/${name}`);
  return res.json();
};

// POST hospital
export const addHospital = async (data) => {
  await fetch(`${API}/hospitals`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

// POST doctor
export const addDoctor = async (data) => {
  await fetch(`${API}/doctors`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};