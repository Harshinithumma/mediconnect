package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String patientName;
    private String doctorName;
    private String hospitalName;
    private String slot;
    private String date;

    public Appointment() {}

    public Appointment(String patientName, String doctorName, String hospitalName, String slot, String date) {
        this.patientName = patientName;
        this.doctorName = doctorName;
        this.hospitalName = hospitalName;
        this.slot = slot;
        this.date = date;
    }

    public Long getId() { return id; }
    public String getPatientName() { return patientName; }
    public String getDoctorName() { return doctorName; }
    public String getHospitalName() { return hospitalName; }
    public String getSlot() { return slot; }
    public String getDate() { return date; }

    public void setId(Long id) { this.id = id; }
    public void setPatientName(String patientName) { this.patientName = patientName; }
    public void setDoctorName(String doctorName) { this.doctorName = doctorName; }
    public void setHospitalName(String hospitalName) { this.hospitalName = hospitalName; }
    public void setSlot(String slot) { this.slot = slot; }
    public void setDate(String date) { this.date = date; }
}