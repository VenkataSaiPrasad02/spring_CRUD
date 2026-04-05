package com.prasad.studentapp2.mapper;

import com.prasad.studentapp2.dto.StudentDTO;
import com.prasad.studentapp2.entity.Student;

public class StudentMapper {

    public static StudentDTO toDTO(Student student) {
        StudentDTO dto = new StudentDTO();

        dto.setId(student.getId());
        dto.setName(student.getName());
        dto.setEmail(student.getEmail());
        dto.setPhone(student.getPhone());
        dto.setCourse(student.getCourse());
        dto.setCity(student.getCity());
        dto.setDob(student.getDob());
        dto.setGender(student.getGender());
        dto.setAddress(student.getAddress());
        dto.setRegistrationNumber(student.getRegistrationNumber());
        dto.setStatus(student.getStatus());

        return dto;
    }

    public static Student toEntity(StudentDTO dto) {
        Student student = new Student();

        student.setId(dto.getId());
        student.setName(dto.getName());
        student.setEmail(dto.getEmail());
        student.setPhone(dto.getPhone());
        student.setCourse(dto.getCourse());
        student.setCity(dto.getCity());
        student.setDob(dto.getDob());
        student.setGender(dto.getGender());
        student.setAddress(dto.getAddress());
        student.setRegistrationNumber(dto.getRegistrationNumber());
        student.setStatus(dto.getStatus());

        return student;
    }
}