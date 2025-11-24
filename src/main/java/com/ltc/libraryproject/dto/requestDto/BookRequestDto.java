package com.ltc.libraryproject.dto.requestDto;

import lombok.Data;

import java.util.Date;
import java.util.Set;

@Data
public class BookRequestDto {
    private String title;
    private double price;
    private Date publicationYear;
    private Long authorId;
    private Set<Long> categoryIds;

}
