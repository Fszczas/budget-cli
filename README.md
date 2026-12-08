first project budget-cli 
terminal app that lets u manage your expenses from using commands in terminal.

# DATA

project saves your expenses in budget.json file 
id will be taken from actual budget.json highest id simple personal tool, reusing an id after deleting the last expense is acceptable.
amount is in cents fe. 45.50 = 4550
date is time in ISO format 

budget.json format: 
[
	{
		id: integer
		date: string
		category: string
		amount: int
		description(optional): string
	}, ...
]

# FILES STRUCTURE

manageExpenses.js will have all clean function like adding, removing, listing, summaring
storage.js file will be reading/writing budget.json file through loadBudget() and saveBudget(state)
cli.js will be also using process.argv i console.errors/logs
validation.js will be validating parsing cathegorizing
errors.js file z ValidationError class which returns proper error if data is broken
format.js will be formatting cents to amount, iso to date


# POTENCIAL ERRORS

action		fault		type		program response
amount < 0		user	ValidationError		errror 1
wrong commands 		user		ValidationError		error 1
wrong id 		noone		NotFoundError		error 1
corrupted file 		computer		SyntaxError		error 1
no budget.json		noone		no error		start with empty list 0
