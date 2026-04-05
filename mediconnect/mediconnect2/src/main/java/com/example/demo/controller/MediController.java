package com.example.demo.controller;

import com.example.demo.entity.*;
import com.example.demo.service.MediService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class MediController {

    private final MediService service;

    public MediController(MediService s) {
        this.service = s;
    }

    // Hospitals
    @GetMapping("/hospitals")
    public List<Hospital> getHospitals() {
        return service.getHospitals();
    }

    @PostMapping("/hospitals")
    public Hospital addHospital(@RequestBody Hospital h) {
        return service.addHospital(h);
    }

    // Doctors
    @GetMapping("/doctors")
    public List<Doctor> getDoctors() {
        return service.getDoctors();
    }

    @GetMapping("/doctors/{hospital}")
    public List<Doctor> getDoctorsByHospital(@PathVariable String hospital) {
        return service.getDoctorsByHospital(hospital);
    }

    @PostMapping("/doctors")
    public Doctor addDoctor(@RequestBody Doctor d) {
        return service.addDoctor(d);
    }
}