import { NotFoundError } from "./errors.js";

export function addExpense(expenses, { amount, category, description}, date){
	const ids = expenses.map(expense => expense.id);
	let nextId = 1;
	if(ids.length > 0){
		nextId = Math.max(...ids) + 1;
	}
	return [
		...expenses,
		{
			id: nextId,
			date,
			category,
			amount,
			description
		}
	]
}

export function removeExpense(expenses, id){
	const exist = expenses.some(expense => expense.id === id);

	if(!exist){
		throw new NotFoundError(`Expense with that id: ${id} doesn't exist.`)
	}
	return expenses.filter(expense => expense.id !== id);
}

export function filterByCategory(expenses, category){
	return expenses.filter(expense => expense.category === category);
}

function categoryNames(expenses) {
	return [...new Set(expenses.map(expense => expense.category))];
}

export function summarize(expenses){
	const result = {
		categories: [],
		total: 0
	}

	const categories = categoryNames(expenses);

	for(let category of categories){
		const filteredCategoriesExpenses = filterByCategory(expenses, category);
		const categorySum = filteredCategoriesExpenses.reduce((sum, expense) => sum + expense.amount, 0);
		result.categories.push({category, sum: categorySum});
	}

	result.categories.sort((a, b) => b.sum - a.sum);
	result.total = result.categories.reduce((totalSum, category) => totalSum + category.sum, 0);

	return result;
}

