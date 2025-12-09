const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  userId: String,
  category: String,
  amount: Number,
  date: String
});

module.exports = mongoose.model("Expense", expenseSchema);
