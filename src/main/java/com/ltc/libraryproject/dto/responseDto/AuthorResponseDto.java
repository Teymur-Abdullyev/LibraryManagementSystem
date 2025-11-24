package com.ltc.libraryproject.dto.responseDto;

import lombok.Data;

import java.util.Set;

@Data
public class AuthorResponseDto {
    private Long id;
    private String authorName;
    private Set<String> bookTitles;
}
