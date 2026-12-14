import { NotFoundError } from "./errors.js";

export function formatAmount(cents){
	return (cents / 100).toFixed(2);
}

export function formatSummary(summary){
	if(summary.categories.length === 0) return "No expenses yet";

	let result = ``;
	for(let {category, sum} of summary.categories){
		result += `${category.padEnd(10)} ${formatAmount(sum).padStart(8)}\n`;
	}

	return result + `${"Total:".padEnd(10)} ${formatAmount(summary.total).padStart(8)}`;
}

export function formatList(list){
	if(list.length === 0) return "No expenses found";

	let result = ``;
	for(let {id, date, category, amount, description} of list){
		result += `#${id}: ${date} ${category} ${formatAmount(amount)} ${description}\n`;
	}
	return result.trimEnd();
}