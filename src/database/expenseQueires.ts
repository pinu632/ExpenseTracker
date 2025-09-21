import db from "./db";

// Define Expense type
export interface Expense {
  id?: number;
  title: string;
  amount: number;
  user_id:number,
  date: string;
  time?: string;
  place?: any;
  category: string;
  payment_method: string;
  notes?: any;
  recurring?: string;
  created_at?: string;
}

export const testDB = (): void => {
  db.transaction(tx => {
    tx.executeSql(
      "SELECT * FROM expenses",
      [],
      (_tx, results) => {
        const rows = results.rows;
        const expenses: Expense[] = [];
        for (let i = 0; i < rows.length; i++) {
          expenses.push(rows.item(i) as Expense);
        }
     
      },
      (_tx, error) => {
        console.error("Error fetching expenses:", error);
        return false;
      }
    );
  });
};


interface InsertExpenseParams {
  title: string;
  amount: number;
  category: string;
  user_id:number,
  payment_method: string; // required
  date?: string;
  time?: string;
  place?: string;
  notes?: string;
  recurring?: string;
}

export const insertExpense = (expense: InsertExpenseParams): void => {
  const {
    title,
    amount,
    category,
    user_id,
    payment_method,
    date,
    time,
    place,
    notes,
    recurring,
  } = expense;

  db.transaction(tx => {
    tx.executeSql(
      `INSERT INTO expenses 
       (title, amount,user_id, category, payment_method, date, time, place, notes, recurring) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,?)`,
      [
        title,
        amount,
        user_id,
        category,
        payment_method,
        date || new Date().toISOString().split("T")[0], // default to today
        time || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        place || null,
        notes || null,
        recurring || "No",
      ],
      (_tx, result) => {
        console.log("Expense inserted successfully with ID:", result.insertId);
      },
      (_tx, error) => {
        console.error("Error inserting expense:", error);
        return false; // stops transaction on error
      }
    );
  });
};

export const getAllExpenses = (user_id: number, callback: (expenses: Expense[]) => void) => {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT * FROM expenses WHERE user_id = ? ORDER BY date DESC, time DESC`,
      [user_id],
      (_tx, results) => {
        const rows = results.rows;
        const expenses: Expense[] = [];
        for (let i = 0; i < rows.length; i++) {
          expenses.push(rows.item(i) as Expense);
        }
        callback(expenses); // return expenses via callback
      },
      (_tx, error) => {
        console.error("Error fetching expenses:", error);
        callback([]); // return empty array on error
        return false;
      }
    );
  });
};
export const getExpenseById = (id: number, callback: (expenses: Expense[]) => void) => {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT * FROM expenses WHERE id = ?`,
      [id],
      (_tx, results) => {
        const rows = results.rows;
        const expenses: Expense[] = [];
        for (let i = 0; i < rows.length; i++) {
          expenses.push(rows.item(i) as Expense);
        }
        callback(expenses); // return expenses via callback
      },
      (_tx, error) => {
        console.error("Error fetching expenses:", error);
        callback([]); // return empty array on error
        return false;
      }
    );
  });
};