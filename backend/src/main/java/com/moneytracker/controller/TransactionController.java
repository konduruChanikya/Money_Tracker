package com.moneytracker.controller;

import com.moneytracker.dto.TransactionDTO;
import com.moneytracker.service.AccountMonthlyReport;
import com.moneytracker.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/transactions")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class TransactionController {

    private final TransactionService transactionService;

    /**
     * Create a new transaction
     */
    @PostMapping
    public ResponseEntity<TransactionDTO> createTransaction(@RequestBody TransactionDTO dto) {
        try {
            TransactionDTO createdTransaction = transactionService.saveTransaction(dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdTransaction);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Get all transactions
     */
    @GetMapping
    public ResponseEntity<List<TransactionDTO>> getAllTransactions() {
        List<TransactionDTO> transactions = transactionService.getAllTransactions();
        return ResponseEntity.ok(transactions);
    }

    /**
     * Get transaction by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<TransactionDTO> getTransactionById(@PathVariable Long id) {
        try {
            TransactionDTO transaction = transactionService.getTransactionById(id);
            return ResponseEntity.ok(transaction);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Update a transaction
     */
    @PutMapping("/{id}")
    public ResponseEntity<TransactionDTO> updateTransaction(@PathVariable Long id, @RequestBody TransactionDTO dto) {
        try {
            TransactionDTO updatedTransaction = transactionService.updateTransaction(id, dto);
            return ResponseEntity.ok(updatedTransaction);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Delete a transaction
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransaction(@PathVariable Long id) {
        try {
            transactionService.deleteTransaction(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Get transactions by account
     */
    @GetMapping("/account/{account}")
    public ResponseEntity<List<TransactionDTO>> getTransactionsByAccount(@PathVariable String account) {
        try {
            List<TransactionDTO> transactions = transactionService.getTransactionsByAccount(account);
            return ResponseEntity.ok(transactions);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Get account balance
     */
    @GetMapping("/balance/{account}")
    public ResponseEntity<Map<String, Object>> getAccountBalance(@PathVariable String account) {
        try {
            BigDecimal balance = transactionService.getAccountBalance(account);
            return ResponseEntity.ok(Map.of(
                    "account", account,
                    "balance", balance
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Get transactions for a specific month
     */
    @GetMapping("/monthly/{year}/{month}")
    public ResponseEntity<List<TransactionDTO>> getMonthlyTransactions(
            @PathVariable int year,
            @PathVariable int month) {
        try {
            List<TransactionDTO> transactions = transactionService.getMonthlyTransactions(year, month);
            return ResponseEntity.ok(transactions);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Get account monthly report
     */
    @GetMapping("/report/{account}/{year}/{month}")
    public ResponseEntity<AccountMonthlyReport> getAccountMonthlyReport(
            @PathVariable String account,
            @PathVariable int year,
            @PathVariable int month) {
        try {
            AccountMonthlyReport report = transactionService.getAccountMonthlyReport(account, year, month);
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "message", "Money Tracker API is running"
        ));
    }
}
