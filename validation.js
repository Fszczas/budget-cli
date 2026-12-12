import { ValidationError } from "./errors.js";

export function parseAmount(text){
	const AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/;
	if(AMOUNT_PATTERN.test(text) && Number(text) > 0){
		return Math.round(Number(text) * 100);
	} else {
		throw new ValidationError('Amount must be a positive number with up to 2 decimals, e.g. 45.50.');
	}
}

export function parseCategory(text){
	if(text === undefined) throw new ValidationError("Wrong category passed.");
	const cleanedText = text.trim().toLowerCase();
	if(cleanedText.length < 1) throw new ValidationError("Wrong category passed.");
	return cleanedText;
}

export function parseId(text){
	const id = Number(text);
	if(id <= 0 || !Number.isInteger(id)){
		throw new ValidationError("Id must be an integer value higher than 0.");
	} else {
		return id;
	}
}

