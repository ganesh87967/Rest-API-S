package com.gym.gym_api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.gym.gym_api.entity.Exercise;

public interface ExerciseRepository extends JpaRepository<Exercise, Long> {

}