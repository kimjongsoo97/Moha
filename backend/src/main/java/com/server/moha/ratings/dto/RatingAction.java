package com.server.moha.ratings.dto;

import com.fasterxml.jackson.annotation.JsonValue;

public enum RatingAction {
    CREATED("CREATED"),
    UPDATED("UPDATED"),
    DELETED("DELETED");

    private final String value;

    RatingAction(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }
}
