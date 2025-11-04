# Credit Card Validator
A JavaScript implementation of the Luhn algorithm for credit card number validation.

## Features
- Validates credit card numbers using Luhn algorithm
- Detects card companies (Visa, Mastercard, Amex, Discover)
- Processes multiple cards in batch
- Identifies companies with invalid cards

## How to Use
Run `node CreditCardValidator.js` to see validation results.

The script automatically tests various credit cards and shows which are invalid.

## Supported Companies
- Visa (starts with 4)
- Mastercard (starts with 5) 
- American Express (starts with 3)
- Discover (starts with 6)
