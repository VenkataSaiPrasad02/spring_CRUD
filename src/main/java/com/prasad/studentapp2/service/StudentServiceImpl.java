package com.prasad.studentapp2.service;

import com.prasad.studentapp2.dto.StudentDTO;
import com.prasad.studentapp2.entity.Status;
import com.prasad.studentapp2.entity.Student;
import com.prasad.studentapp2.exception.ResourceNotFoundException;
import com.prasad.studentapp2.mapper.StudentMapper;
import com.prasad.studentapp2.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public StudentDTO saveStudent(StudentDTO studentDTO) {
        Student student = StudentMapper.toEntity(studentDTO);

        student.setId(null);

        if (student.getRegistrationNumber() == null || student.getRegistrationNumber().isBlank()) {
            long count = studentRepository.count() + 1;
            student.setRegistrationNumber("26MCA" + String.format("%03d", count));
        }

        if (student.getStatus() == null) {
            student.setStatus(Status.ACTIVE);
        }

        Student savedStudent = studentRepository.save(student);
        return StudentMapper.toDTO(savedStudent);
    }

    @Override
    public List<StudentDTO> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map(StudentMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public StudentDTO getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
        return StudentMapper.toDTO(student);
    }

    @Override
    public StudentDTO getStudentByRegistrationNumber(String regNo) {
        Student student = studentRepository.findByRegistrationNumber(regNo)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with reg no: " + regNo));
        return StudentMapper.toDTO(student);
    }

    @Override
    public void deleteStudentByRegistrationNumber(String regNo) {
        studentRepository.deleteByRegistrationNumber(regNo);
    }

    @Override
    public StudentDTO updateStudent(Long id, StudentDTO studentDTO) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        existing.setName(studentDTO.getName());
        existing.setEmail(studentDTO.getEmail());
        existing.setPhone(studentDTO.getPhone());
        existing.setCourse(studentDTO.getCourse());
        existing.setCity(studentDTO.getCity());
        existing.setDob(studentDTO.getDob());
        existing.setGender(studentDTO.getGender());
        existing.setAddress(studentDTO.getAddress());

        Student updated = studentRepository.save(existing);
        return StudentMapper.toDTO(updated);
    }

    @Override
    public void deleteStudentById(Long id) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
        studentRepository.delete(existing);
    }

    @Override
    public StudentDTO patchStudent(Long id, StudentDTO studentDTO) {

        Student existingStudent = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        if (studentDTO.getName() != null) {
            existingStudent.setName(studentDTO.getName());
        }

        if (studentDTO.getEmail() != null) {
            existingStudent.setEmail(studentDTO.getEmail());
        }

        if (studentDTO.getPhone() != null) {
            existingStudent.setPhone(studentDTO.getPhone());
        }

        if (studentDTO.getCourse() != null) {
            existingStudent.setCourse(studentDTO.getCourse());
        }

        if (studentDTO.getCity() != null) {
            existingStudent.setCity(studentDTO.getCity());
        }

        if (studentDTO.getDob() != null) {
            existingStudent.setDob(studentDTO.getDob());
        }

        if (studentDTO.getGender() != null) {
            existingStudent.setGender(studentDTO.getGender());
        }

        if (studentDTO.getAddress() != null) {
            existingStudent.setAddress(studentDTO.getAddress());
        }

        Student savedStudent = studentRepository.save(existingStudent);

        return StudentMapper.toDTO(savedStudent);
    }
}