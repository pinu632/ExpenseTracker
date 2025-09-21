import db from "./db";

export const CreateTable = () => {
  db.transaction(
    txn => {

      // Create users table
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          security_question TEXT NOT NULL,
          security_answer TEXT NOT NULL,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );`,
        [],
        () => console.log("Users table created successfully"),
        (_txn, error) => {
          console.error("Error creating users table:", error);
          return false;
        }
      );

      // Create expenses table with foreign key to users
      txn.executeSql(
        `CREATE TABLE IF NOT EXISTS expenses (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          title TEXT NOT NULL,
          amount REAL NOT NULL,
          category TEXT NOT NULL,
          payment_method TEXT NOT NULL,
          date TEXT,
          time TEXT,
          place TEXT,
          notes TEXT,
          recurring TEXT,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );`,
        [],
        () => console.log("Expenses table created successfully with foreign key to users"),
        (_txn, error) => {
          console.error("Error creating expenses table:", error);
          return false;
        }
      );
    },
    error => {
      console.error("Transaction error:", error);
    },
    () => {
      console.log("Transaction completed successfully");
    }
  );
};
