# budget-cli

A small command-line tool for tracking personal expenses. Written in plain Node.js with no dependencies.

## Requirements

Node.js 18 or newer.

## Usage

```
node cli.js <command> [options]
```

| Command | Description |
|---|---|
| `add <amount> <category> [description]` | Add an expense |
| `remove <id>` | Remove an expense by id |
| `list [--category <category>]` | List all expenses, or only one category |
| `summary` | Show totals per category |
| `help` | Show available commands |

## Example

```
$ node cli.js add 45.50 food "lunch"
Added #1: 45.50 food

$ node cli.js add 12 transport
Added #2: 12.00 transport

$ node cli.js list
#1: 2026-12-14 food 45.50 lunch
#2: 2026-12-14 transport 12.00

$ node cli.js summary
food          45.50
transport     12.00
Total:        57.50

$ node cli.js add -5 food
Amount must be a positive number with up to 2 decimals, e.g. 45.50.
```

## Data

Expenses are saved to `budget.json` in the current directory. If the file does not exist, the app starts with an empty list.

```json
[
  {
    "id": 1,
    "date": "2026-12-14",
    "category": "food",
    "amount": 4550,
    "description": "lunch"
  }
]
```

## Project structure

| File | Responsibility |
|---|---|
| `cli.js` | Entry point: reads arguments, prints output, handles errors |
| `manageExpenses.js` | Core logic: add, remove, filter, summarize |
| `validation.js` | Parses and validates user input |
| `format.js` | Turns data into readable text |
| `storage.js` | Reads and writes `budget.json` |
| `errors.js` | Custom error classes |

## Design decisions

- **Amounts are stored in cents** (`45.50` → `4550`). Integers avoid floating-point errors such as `0.1 + 0.2 !== 0.3`.
- **Pure core, side effects at the edge.** Only `cli.js` touches `process.argv`, the console and the current date. Everything else is a pure function that takes data and returns new data, which keeps the logic easy to test and reuse.
- **Errors are handled by type.** Invalid input, a missing id and a corrupted `budget.json` each print a short message and exit with code `1`. Unexpected errors are not hidden.
