package com.prasad.studentapp2.controller;

import com.prasad.studentapp2.dto.StudentDTO;
import com.prasad.studentapp2.response.ApiResponse;
import com.prasad.studentapp2.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping
    public ApiResponse createStudent(@Valid @RequestBody StudentDTO dto) {
        StudentDTO saved = studentService.saveStudent(dto);
        return new ApiResponse(
                LocalDateTime.now(),
                HttpStatus.OK.value(),
                "Student created successfully",
                saved
        );
    }

    @GetMapping
    public ApiResponse getAllStudents() {
        return new ApiResponse(
                LocalDateTime.now(),
                200,
                "Student fetched successfully.",
                studentService.getAllStudents()
        );
    }

    @GetMapping("/{id}")
    public ApiResponse getById(@PathVariable Long id) {
        return new ApiResponse(
                LocalDateTime.now(),
                200,
                "Student fetched successfully.",
                studentService.getStudentById(id)
        );
    }

    @GetMapping("/reg/{regNo}")
    public ApiResponse getByRegistrationNumber(@PathVariable String regNo) {
        StudentDTO student = studentService.getStudentByRegistrationNumber(regNo);

        return new ApiResponse(
                LocalDateTime.now(),
                200,
                "Student fetched successfully",
                student
        );
    }

    @DeleteMapping("/reg/{regNo}")
    public ApiResponse deleteByRegistrationNumber(@PathVariable String regNo) {
        studentService.deleteStudentByRegistrationNumber(regNo);

        return new ApiResponse(
                LocalDateTime.now(),
                200,
                "Student deleted successfully",
                null
        );
    }

    @PutMapping("/{id}")
    public ApiResponse updateStudent(@PathVariable Long id, @Valid @RequestBody StudentDTO dto) {
        return new ApiResponse(
                LocalDateTime.now(),
                200,
                "Student updated successfully.",
                studentService.updateStudent(id, dto)
        );
    }

    @DeleteMapping("/{id}")
    public ApiResponse deleteById(@PathVariable Long id) {
        studentService.deleteStudentById(id);
        return new ApiResponse(
                LocalDateTime.now(),
                200,
                "Student deleted successfully.",
                null
        );
    }

    @PatchMapping("/{id}")
    public ApiResponse patchStudent(@PathVariable Long id,
                                    @RequestBody StudentDTO studentDTO) {

        StudentDTO updated = studentService.patchStudent(id, studentDTO);

        return new ApiResponse(
                LocalDateTime.now(),
                200,
                "Student updated successfully",
                updated
        );
    }
}