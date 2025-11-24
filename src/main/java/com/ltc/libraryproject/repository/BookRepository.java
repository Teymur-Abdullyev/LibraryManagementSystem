package com.ltc.libraryproject.repository;

import com.ltc.libraryproject.entity.BookEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
@Repository

public interface BookRepository extends JpaRepository<BookEntity, Long> {

    BookEntity saveBook(BookEntity book);

    Optional<BookEntity> getBookById(Long id);

    List<BookEntity> getAllBooks();

    List<BookEntity> getBooksByAuthorName(String authorName);

    void deleteBook(Long id);
}

