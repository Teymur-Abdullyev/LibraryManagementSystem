package com.ltc.libraryproject.dto.responseDto;

import lombok.Data;

import java.util.Date;
import java.util.Set;

@Data
public class BookResponseDto {
    private Long id;
    private String title;
    private double price;
    private Date publicationDate;
    private String authorName;
    private Set<String> categories;
}
