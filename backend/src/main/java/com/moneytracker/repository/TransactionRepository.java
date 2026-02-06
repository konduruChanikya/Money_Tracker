package com.moneytracker.repository;

import com.moneytracker.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    /**
     * Find all transactions for a specific account
     */
    List<Transaction> findByAccount(Transaction.BankAccount account);

    /**
     * Find all transactions for a specific date range
     */
    List<Transaction> findByDateBetween(LocalDate startDate, LocalDate endDate);

    /**
     * Find all transactions for a specific account and date range
     */
    @Query("SELECT t FROM Transaction t WHERE t.account = :account AND t.date BETWEEN :startDate AND :endDate")
    List<Transaction> findByAccountAndDateRange(@Param("account") Transaction.BankAccount account,
                                                @Param("startDate") LocalDate startDate,
                                                @Param("endDate") LocalDate endDate);

    /**
     * Find all income transactions for a specific account and month
     */
    @Query("SELECT t FROM Transaction t WHERE t.account = :account AND t.type = 'INCOME' " +
           "AND YEAR(t.date) = :year AND MONTH(t.date) = :month")
    List<Transaction> findIncomeByAccountAndMonth(@Param("account") Transaction.BankAccount account,
                                                   @Param("year") int year,
                                                   @Param("month") int month);

    /**
     * Find all expense transactions for a specific account and month
     */
    @Query("SELECT t FROM Transaction t WHERE t.account = :account AND t.type = 'EXPENSE' " +
           "AND YEAR(t.date) = :year AND MONTH(t.date) = :month")
    List<Transaction> findExpenseByAccountAndMonth(@Param("account") Transaction.BankAccount account,
                                                    @Param("year") int year,
                                                    @Param("month") int month);

    /**
     * Get total amount for a specific type and account
     */
    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.type = :type AND t.account = :account")
    BigDecimal getTotalByTypeAndAccount(@Param("type") Transaction.TransactionType type,
                                        @Param("account") Transaction.BankAccount account);
}
