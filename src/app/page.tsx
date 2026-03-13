"use client";
import React, { useState } from "react";

interface Expense {
  title: string;
  amount: number;
  date: string;
}

const ExpenseTracker: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<string>("");

  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();


    

    const newExpense: Expense = {
      title,
      amount,
      date,
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount(0);
    setDate("");
  };

  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      {/* FORM */}
      <form className="expense-form" onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">Add Expense</button>
      </form>

      {/* TOTAL */}
      <div className="total">
        <h2>Total Expense: ₹{totalExpense}</h2>
      </div>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((expense, index) => (
            <tr key={index}>
              <td>{expense.title}</td>
              <td>₹{expense.amount}</td>
              <td>{expense.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTracker;