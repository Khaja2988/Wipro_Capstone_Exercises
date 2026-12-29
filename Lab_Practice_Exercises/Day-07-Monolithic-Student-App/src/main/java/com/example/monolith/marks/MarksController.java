package com.example.monolith.marks;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/marks")
public class MarksController {
    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @GetMapping
    public List<Marks> getAll() { return marksService.getAll(); }

    @GetMapping("/student/{studentId}")
    public List<Marks> getByStudentId(@PathVariable Long studentId) {
        return marksService.getByStudentId(studentId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Marks recordMarks(@RequestBody Marks input) {
        return marksService.recordMarks(input);
    }
}
