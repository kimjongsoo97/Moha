package com.server.moha.profiles.converter;

import com.server.moha.profiles.model.GenreTrait;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

//postgre sql 의 enum 타입이랑 매핑 시켜주기 위한 컨버터
@Converter(autoApply = true)
public class GenreTraitConverter implements AttributeConverter<GenreTrait, String> {

    @Override
    public String convertToDatabaseColumn(GenreTrait attribute) {
        return attribute == null ? null : attribute.name();
    }

    @Override
    public GenreTrait convertToEntityAttribute(String dbData) {
        return dbData == null ? null : GenreTrait.valueOf(dbData);
    }
}
