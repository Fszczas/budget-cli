import { readFileSync, writeFileSync } from "node:fs";

const BUDGET_PATH = 'budget.json';

export function loadBudget(){
	try {
		const budgetFile = readFileSync(BUDGET_PATH, 'utf-8').trim();
		if(budgetFile.length < 1) return [];
		return JSON.parse(budgetFile);
	} catch (error) {
		if(error.code === "ENOENT"){
			return [];
		} else {
			throw error;
		}
	}
}

export function saveBudget(expenses){
	writeFileSync(BUDGET_PATH, JSON.stringify(expenses, null, 2), 'utf8');
}