import { ValidationError, NotFoundError } from "./errors.js";
import { addExpense, filterByCategory, removeExpense, summarize } from "./manageExpenses.js";
import { loadBudget, saveBudget } from "./storage.js";
import { parseAmount, parseCategory, parseId } from "./validation.js";
import { formatSummary, formatAmount, formatList } from "./format.js";

const USAGE = `Usage: node cli.js <command> [options]

  Commands:
    help                                         show all available commands
    add     <amount> <category> [description]    add expense
    remove  <id>                                 remove expense
    list    [--category <category>]              list expenses by category
    summary                                      summarize all expenses by categories`;

const [command, ...args] = process.argv.slice(2);

try {
	let expenses = loadBudget();

	switch(command){
	case "add":
		expenses = addExpense(expenses, {amount: parseAmount(args[0]), category: parseCategory(args[1]), description: args[2] ?? "" }, new Date().toISOString().slice(0, 10));
		saveBudget(expenses);
		const addedObj = expenses.at(-1);
		console.log(`Added #${addedObj.id}: ${formatAmount(addedObj.amount)} ${addedObj.category}`);
		break;
	case "remove":
		const idToRemove = parseId(args[0]);
		expenses = removeExpense(expenses, idToRemove);
		saveBudget(expenses);
		console.log(`Removed #${idToRemove}`);
		break;
	case "list":
		const index = args.indexOf("--category");
		if(index === -1) {
			console.log(formatList(expenses));
		} else {
			const expensesByCategory = filterByCategory(expenses, parseCategory(args[index + 1]));
			console.log(formatList(expensesByCategory));
		}
		break;
	case "summary":
		const summarizedPerCategory = summarize(expenses);
		console.log(formatSummary(summarizedPerCategory));
		break;
	case "help":
		console.log(USAGE);
		break;
	default:
		if(command !== undefined){
			console.error(`Unknown command: ${command}`);
		}
		console.error(USAGE);
		process.exitCode = 1;
	}
} catch(error) {
	if(error instanceof ValidationError){
		console.error(error.message);
		process.exitCode = 1;
	} else if(error instanceof NotFoundError){
		console.error(error.message);
		process.exitCode = 1;
	}else if(error instanceof SyntaxError){
		console.error("budget.json is corrupted");
		process.exitCode = 1;
	}else{
		throw error;
	}
}



