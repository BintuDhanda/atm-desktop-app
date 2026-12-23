# Apex Bank ATM — Desktop Simulator (Electron JS)

A clean, basic ATM desktop simulator built with **Electron JS**. It simulates core ATM operations—entering an ATM number, withdrawing cash, checking balance, viewing transaction receipts and history, and continuing or exiting a session—using in-memory demo accounts.

## Features

- Enter an ATM card number (8–16 digits) via keyboard or the on-screen numeric keypad
- Preloaded quick demo cards (any other 8–16 digit number starts with a `$1,000.00` demo balance)
- Cash withdrawal with quick preset amounts (`$20`–`$1,000`) or custom whole-dollar amount
- Balance validation and insufficient funds protection
- Transaction success confirmation with receipt details (Transaction ID, type, amount, remaining balance, date & time)
- Live balance display and session transaction history
- Smooth **Continue** / **Exit** flow with a thank-you screen and safe app quit

## Screens Walkthrough

### 1. Enter ATM Number
Enter an 8–16 digit ATM number using your keyboard or the on-screen keypad, or click one of the quick demo card buttons to get started.

![Enter ATM Number Screen](screenshots/01-enter-atm-number.png)

### 2. Main Menu
Once authenticated, the main menu greets the cardholder with a masked card number and quick tiles for **Withdraw Amount**, **Check Balance**, **Transactions**, and **Exit**.

![Main Menu Screen](screenshots/02-main-menu.png)

### 3. Withdraw Amount
Displays the available balance and lets you choose a preset cash amount (`$20`, `$50`, `$100`, `$200`, `$500`, `$1,000`) or enter a custom whole-dollar amount.

![Withdraw Amount Screen](screenshots/03-withdraw-amount.png)

### 4. Transaction Successful
After a valid withdrawal, a confirmation receipt shows the Transaction ID, transaction type, withdrawn amount, remaining balance, and timestamp, with options to **Continue** or **Exit**.

![Transaction Successful Screen](screenshots/04-transaction-success.png)

### 5. Check Balance
Shows the current available balance for the active card with **Continue** (back to menu) and **Exit** actions.

![Check Balance Screen](screenshots/05-check-balance.png)

### 6. Recent Transactions
Lists all successful withdrawals made during the current session, including the transaction ID, timestamp, amount, and balance after each transaction.

![Transaction History Screen](screenshots/06-transaction-history.png)

### 7. Exit / Thank You
Ends the session safely and lets the user either **Use Another Card** or **Close App**.

![Exit Thank You Screen](screenshots/07-exit-thank-you.png)

## Demo Cards

| ATM Number | Cardholder | Starting Balance |
| --- | --- | --- |
| `1234 5678 9012` | Alex Morgan | `$1,500.00` |
| `4532 9876 5432` | Priya Sharma | `$5,000.00` |
| `6011 0000 1111` | Jordan Lee | `$250.00` |
| Any other 8–16 digits | Valued Customer | `$1,000.00` |

> **Note:** All account data is stored in memory for simplicity and resets when the app closes (no database/SQLite required).

## Getting Started

```bash
# Install dependencies
npm install

# Run the ATM desktop app
npm start
```

## Project Structure

```text
ATM App/
├── main.js          # Electron main process & window management
├── preload.js       # Secure IPC bridge for quitting the app
├── index.html       # ATM screens & keypad markup
├── styles.css       # Dark ATM terminal styling
├── renderer.js      # State, validation, transactions & keypad logic
├── screenshots/     # App screenshots used in this README
└── package.json     # Dependencies and npm scripts
```
