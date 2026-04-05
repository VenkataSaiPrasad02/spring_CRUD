package com.prasad.studentapp2.repository;

import com.prasad.studentapp2.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByRegistrationNumber(String registrationNumber);

    void deleteByRegistrationNumber(String registrationNumber);
}