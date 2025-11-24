package com.ltc.libraryproject.dto.responseDto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;
@Data
@Getter
@Setter
public class CategoryResponseDto {
    private Long id;
    private String name;
    private Set<String> bookTitles;
}
