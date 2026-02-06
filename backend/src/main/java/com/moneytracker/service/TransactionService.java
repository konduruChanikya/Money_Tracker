package com.moneytracker.service;

import com.moneytracker.dto.TransactionDTO;
import com.moneytracker.model.Transaction;
import com.moneytracker.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;

    /**
     * Save a new transaction
     */
    public TransactionDTO saveTransaction(TransactionDTO dto) {
        Transaction transaction = new Transaction();
        transaction.setDate(dto.getDate());
        transaction.setType(Transaction.TransactionType.valueOf(dto.getType().toUpperCase()));
        transaction.setCategory(dto.getCategory());
        transaction.setAccount(Transaction.BankAccount.valueOf(dto.getAccount().toUpperCase()));
        transaction.setDescription(dto.getDescription());
        transaction.setAmount(dto.getAmount());

        Transaction saved = transactionRepository.save(transaction);
        return convertToDTO(saved);
    }

    /**
     * Get all transactions
     */
    public List<TransactionDTO> getAllTransactions() {
        return transactionRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get transaction by ID
     */
    public TransactionDTO getTransactionById(Long id) {
        return transactionRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
    }

    /**
     * Update a transaction
     */
    public TransactionDTO updateTransaction(Long id, TransactionDTO dto) {
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        transaction.setDate(dto.getDate());
        transaction.setType(Transaction.TransactionType.valueOf(dto.getType().toUpperCase()));
        transaction.setCategory(dto.getCategory());
        transaction.setAccount(Transaction.BankAccount.valueOf(dto.getAccount().toUpperCase()));
        transaction.setDescription(dto.getDescription());
        transaction.setAmount(dto.getAmount());

        Transaction updated = transactionRepository.save(transaction);
        return convertToDTO(updated);
    }

    /**
     * Delete a transaction
     */
    public void deleteTransaction(Long id) {
        transactionRepository.deleteById(id);
    }

    /**
     * Get transactions by account
     */
    public List<TransactionDTO> getTransactionsByAccount(String account) {
        Transaction.BankAccount bankAccount = Transaction.BankAccount.valueOf(account.toUpperCase());
        return transactionRepository.findByAccount(bankAccount).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get account balance
     */
    public BigDecimal getAccountBalance(String account) {
        Transaction.BankAccount bankAccount = Transaction.BankAccount.valueOf(account.toUpperCase());
        BigDecimal income = transactionRepository.getTotalByTypeAndAccount(
                Transaction.TransactionType.INCOME, bankAccount);
        BigDecimal expense = transactionRepository.getTotalByTypeAndAccount(
                Transaction.TransactionType.EXPENSE, bankAccount);
        return income.subtract(expense);
    }

    /**
     * Get transactions for a specific month
     */
    public List<TransactionDTO> getMonthlyTransactions(int year, int month) {
        LocalDate startDate = LocalDate.of(year, month, 1);
        LocalDate endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());
        
        return transactionRepository.findByDateBetween(startDate, endDate).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get monthly summary for an account
     */
    public AccountMonthlyReport getAccountMonthlyReport(String account, int year, int month) {
        Transaction.BankAccount bankAccount = Transaction.BankAccount.valueOf(account.toUpperCase());
        
        List<Transaction> incomeTransactions = transactionRepository.findIncomeByAccountAndMonth(
                bankAccount, year, month);
        List<Transaction> expenseTransactions = transactionRepository.findExpenseByAccountAndMonth(
                bankAccount, year, month);

        BigDecimal totalIncome = incomeTransactions.stream()
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        BigDecimal totalExpense = expenseTransactions.stream()
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return AccountMonthlyReport.builder()
                .account(account)
                .year(year)
                .month(month)
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .netBalance(totalIncome.subtract(totalExpense))
                .incomeCount(incomeTransactions.size())
                .expenseCount(expenseTransactions.size())
                .build();
    }

    /**
     * Convert Transaction entity to DTO
     */
    private TransactionDTO convertToDTO(Transaction transaction) {
        return new TransactionDTO(
                transaction.getId(),
                transaction.getDate(),
                transaction.getType().name(),
                transaction.getCategory(),
                transaction.getAccount().name(),
                transaction.getDescription(),
                transaction.getAmount()
        );
    }
}
