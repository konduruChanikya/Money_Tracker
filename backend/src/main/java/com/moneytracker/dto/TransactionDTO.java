package com.moneytracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransactionDTO {
    private Long id;
    private LocalDate date;
    private String type;  // INCOME or EXPENSE
    private String category;
    private String account;  // SBI or ICICI
    private String description;
    private BigDecimal amount;
}
