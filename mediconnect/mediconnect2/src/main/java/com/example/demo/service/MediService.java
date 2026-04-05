package com.example.demo.service;

import com.example.demo.entity.*;
import com.example.demo.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MediService {

    private final DoctorRepository doctorRepo;
    private final HospitalRepository hospitalRepo;

    public MediService(DoctorRepository d, HospitalRepository h) {
        this.doctorRepo = d;
        this.hospitalRepo = h;
    }

    public List<Hospital> getHospitals() {
        return hospitalRepo.findAll();
    }

    public List<Doctor> getDoctors() {
        return doctorRepo.findAll();
    }

    public List<Doctor> getDoctorsByHospital(String hospital) {
        return doctorRepo.findByHospitalName(hospital);
    }

    public Hospital addHospital(Hospital h) {
        return hospitalRepo.save(h);
    }

    public Doctor addDoctor(Doctor d) {
        return doctorRepo.save(d);
    }
}