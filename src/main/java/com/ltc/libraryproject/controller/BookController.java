package com.ltc.libraryproject.controller;


import com.ltc.libraryproject.dto.requestDto.BookRequestDto;
import com.ltc.libraryproject.dto.responseDto.BookResponseDto;
import com.ltc.libraryproject.service.BookService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping("/save")
    public String create(@RequestBody BookRequestDto bookRequestDTO) {
        return bookService.create(bookRequestDTO);
    }

    @GetMapping("/get-all")
    public List<BookResponseDto> getAll() {
        return bookService.getALl();
    }

    @DeleteMapping("/delete/{id}")
    public void deleteById(@PathVariable Long id) {
        bookService.deleteById(id);
    }

    @PutMapping("/update/{id}")
    public BookResponseDto updateById(@PathVariable Long id, @RequestBody BookRequestDto bookRequestDTO) {
        return bookService.updateById(id, bookRequestDTO);
    }
}