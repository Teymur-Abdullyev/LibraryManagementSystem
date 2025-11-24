package com.ltc.libraryproject.service;
import com.ltc.libraryproject.dto.requestDto.BookRequestDto;
import com.ltc.libraryproject.dto.responseDto.BookResponseDto;
import com.ltc.libraryproject.entity.AuthorEntity;
import com.ltc.libraryproject.entity.BookEntity;
import com.ltc.libraryproject.entity.CategoryEntity;

import com.ltc.libraryproject.repository.AuthorRepository;
import com.ltc.libraryproject.repository.BookRepository;
import com.ltc.libraryproject.repository.CategoryRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class BookService {
    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final CategoryRepository categoryRepository;
    private final ModelMapper modelMapper;

    public BookService(BookRepository bookRepository, AuthorRepository authorRepository, CategoryRepository categoryRepository, ModelMapper modelMapper) {
        this.bookRepository = bookRepository;
        this.authorRepository = authorRepository;
        this.categoryRepository = categoryRepository;
        this.modelMapper = modelMapper;
    }

    public String create(BookRequestDto bookRequestDTO) {

        modelMapper.typeMap(BookRequestDto.class, BookEntity.class).addMappings(mapper -> {
            mapper.skip(BookEntity::setId);
        });



        AuthorEntity author = authorRepository.findById(bookRequestDTO.getAuthorId()).orElseThrow();
        Set<CategoryEntity> categories = categoryRepository.findAllById(bookRequestDTO.getCategoryIds()).stream().collect(Collectors.toSet());

        BookEntity book = modelMapper.map(bookRequestDTO, BookEntity.class);
        book.setAuthorEntity(author);
        book.setCategories(categories);
        bookRepository.save(book);

        return "Successfully added";
    }

    public List<BookResponseDto> getALl() {
        return bookRepository.findAll().stream()
                .map(b -> modelMapper.map(b, BookResponseDto.class))
                .toList();
    }

    public BookResponseDto updateById(Long id, BookRequestDto bookRequestDTO) {
        BookEntity book = bookRepository.findById(id).orElseThrow();
        modelMapper.map(bookRequestDTO, book);
        bookRepository.save(book);
        return modelMapper.map(book, BookResponseDto.class);
    }

    public void deleteById(Long id) {
        bookRepository.deleteById(id);
    }
}