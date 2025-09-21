import { insertExpense } from "../database/expenseQueires";
import { Expense } from "../database/expenseQueires";

interface AddExpenseParams {
  title: string;
  amount: number;
  category: string;
  user_id:number
  payment_method: string;
  date?: string;
  time?: string;
  place?: string;
  notes?: string;
  recurring?: string;
}

export const addExpense = async (
  params: AddExpenseParams
): Promise<{ success: boolean; id?: number; error?: string }> => {
  const { title, amount, category, payment_method, date, time, place, notes, recurring,user_id } = params;

  // --- Validation ---
  if (!title || title.trim() === "") return { success: false, error: "Title is required" };
  if (!category || category.trim() === "") return { success: false, error: "Category is required" };
  if (!payment_method || payment_method.trim() === "") return { success: false, error: "Payment method is required" };
  if (amount === undefined || amount === null || isNaN(amount) || amount <= 0)
    return { success: false, error: "Amount must be a positive number" };

  // --- Prepare values with defaults ---
  const expense: Partial<Expense> = {
    title,
    amount,
    category,
    user_id,
    payment_method,
    date: date || new Date().toISOString().split("T")[0],
    time: time || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    place: place || undefined ||null,
    notes: notes || undefined || null,
    recurring: recurring || "No",
  };

  try {
    // Use the insertExpense function
    insertExpense(expense as { title: string; amount: number; category: string; payment_method: string;user_id:number });

    return { success: true }; // optionally you could return insertId if insertExpense is modified to return it
  } catch (error: any) {
    console.error("Error adding expense:", error);
    return { success: false, error: error.message || "Failed to add expense" };
  }
};
