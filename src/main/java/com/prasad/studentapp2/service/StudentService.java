package com.prasad.studentapp2.service;

import com.prasad.studentapp2.dto.StudentDTO;

import java.util.List;

public interface StudentService {
    StudentDTO saveStudent(StudentDTO studentDTO);
    List<StudentDTO> getAllStudents();
    StudentDTO getStudentById(Long id);
    StudentDTO getStudentByRegistrationNumber(String regNo);
    void deleteStudentByRegistrationNumber(String regNo);
    StudentDTO updateStudent(Long id, StudentDTO studentDTO);
    void deleteStudentById(Long id);
    StudentDTO patchStudent(Long id, StudentDTO studentDTO);
}