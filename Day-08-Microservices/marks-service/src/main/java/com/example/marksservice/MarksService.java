package com.example.marksservice;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class MarksService {
    private final MarksRepository repository;

    public MarksService(MarksRepository repository) {
        this.repository = repository;
    }

    public List<Marks> getAll() {
        return repository.findAll();
    }

    public Marks getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks not found: " + id));
    }

    public List<Marks> getByStudentId(Long studentId) {
        return repository.findByStudentId(studentId);
    }

    public Marks create(Marks input) {
        input.setId(null);
        return repository.save(input);
    }

    public Marks update(Long id, Marks input) {
        Marks existing = getById(id);
        existing.setStudentId(input.getStudentId());
        existing.setCourseId(input.getCourseId());
        existing.setScore(input.getScore());
        return repository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        repository.deleteById(id);
    }
}
