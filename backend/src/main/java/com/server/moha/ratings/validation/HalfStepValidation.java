package com.server.moha.ratings.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class HalfStepValidation implements ConstraintValidator<HalfStep, Double> {

    @Override
    public boolean isValid(Double value, ConstraintValidatorContext context) {
        if(value == null) return true;
        double v = value * 2.0;
        return Math.abs(v - Math.round(v)) < 1e-9;
    }
}
