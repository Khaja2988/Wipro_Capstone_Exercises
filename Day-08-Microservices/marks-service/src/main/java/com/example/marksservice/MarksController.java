package com.example.marksservice;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/marks")
public class MarksController {
    private final MarksService service;

    public MarksController(MarksService service) {
        this.service = service;
    }

    @GetMapping
    public List<Marks> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Marks getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/student/{studentId}")
    public List<Marks> getByStudentId(@PathVariable Long studentId) { return service.getByStudentId(studentId); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Marks create(@RequestBody Marks input) { return service.create(input); }

    @PutMapping("/{id}")
    public Marks update(@PathVariable Long id, @RequestBody Marks input) { return service.update(id, input); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
