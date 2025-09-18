package com.server.moha.users.converter;

import com.server.moha.users.entity.OAuthProviderType;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter
public class OAuthProviderConverter implements AttributeConverter<OAuthProviderType, String> {

    @Override
    public String convertToDatabaseColumn(OAuthProviderType attribute) {
        return attribute == null ? null : attribute.name();
    }

    @Override
    public OAuthProviderType convertToEntityAttribute(String dbData) {
        return dbData == null ? null : OAuthProviderType.valueOf(dbData);
    }
}