// Implements the Luhn algorithm to validate credit card numbers
const validateCred = (arr) => {
  let validCreditSum = 0;
  let count = 1;
  for(let i=arr.length-1; i>=0; i--){
    //console.log(count);
    if(count % 2 !== 0){
      validCreditSum += arr[i];
      count++;
      continue;
    }
    else {
      let doubledNumber = arr[i] * 2;
      doubledNumber > 9? validCreditSum += (doubledNumber - 9) : validCreditSum += doubledNumber;
      count++;
    }
  //console.log(validCreditSum);
  }
  return validCreditSum % 10 == 0 ? true : false;
}


//returns array of strings with company names that use invalid card
const findInvalidCards = (arr) => {
  let invalidCredArray = [];
  invalidCredArray = arr.filter((nestedArr) => validateCred(nestedArr) != true);
  return invalidCredArray;
};

//returns array of company names that issued invalid cards
const idInvalidCardCompanies = (arr) => {
  let invalidCardCompaniesArr = [];
  //to store invalid card numbers from unknown companies
  let unknownCompanies = [];    
  const company = {
    3 : 'Amex',
    4 : 'Visa',
    5 : 'Mastercard',
    6 : 'Discover'
  };

 arr.forEach((nestedArray) => {
  const firstDigit = nestedArray[0];
  const companyName = company[firstDigit];
  if(companyName){
    if(!invalidCardCompaniesArr.includes(companyName)){
      invalidCardCompaniesArr.push(companyName);
    }
  }
  else{
    unknownCompanies.push(nestedArray.join(''));
  }
 });
 if (unknownCompanies.length > 0) {
    console.log('Cards from unknown companies:', unknownCompanies);
  }

 return invalidCardCompaniesArr;
};

//converts an array of string into an array of numbers
const numberArrayConverter = string => string.split('').map(Number);


//Testing numberArrayConverter
console.log(validateCred(numberArrayConverter('4916410405244305742')));	


//returns object with all the invalidCards and company names with invalid cards
const processCards = (arr) => {
  const invalidCards = findInvalidCards(arr);
  const companies = idInvalidCardCompanies(invalidCards);
  return  { invalidCards, companies };	//property value shorthand
}


// All valid credit card numbers
const valid1 = [4, 5, 3, 9, 6, 7, 7, 9, 0, 8, 0, 1, 6, 8, 0, 8];
const valid2 = [5, 5, 3, 5, 7, 6, 6, 7, 6, 8, 7, 5, 1, 4, 3, 9];
const valid3 = [3, 7, 1, 6, 1, 2, 0, 1, 9, 9, 8, 5, 2, 3, 6];
const valid4 = [6, 0, 1, 1, 1, 4, 4, 3, 4, 0, 6, 8, 2, 9, 0, 5];
const valid5 = [4, 5, 3, 9, 4, 0, 4, 9, 6, 7, 8, 6, 9, 6, 6, 6];


// All invalid credit card numbers
const invalid1 = [1, 5, 3, 2, 7, 7, 8, 7, 7, 1, 0, 9, 1, 7, 9, 5];
const invalid2 = [2, 7, 9, 5, 5, 9, 3, 3, 9, 2, 1, 3, 4, 6, 4, 3];
const invalid3 = [3, 7, 5, 7, 9, 6, 0, 8, 4, 4, 5, 9, 9, 1, 4];
const invalid4 = [6, 0, 1, 1, 1, 2, 7, 9, 6, 1, 7, 7, 7, 9, 3, 5];
const invalid5 = [5, 3, 8, 2, 0, 1, 9, 7, 7, 2, 8, 8, 3, 8, 5, 4];


// Can be either valid or invalid
const mystery1 = [3, 4, 4, 8, 0, 1, 9, 6, 8, 3, 0, 5, 4, 1, 4];
const mystery2 = [5, 4, 6, 6, 1, 0, 0, 8, 6, 1, 6, 2, 0, 2, 3, 9];
const mystery3 = [6, 0, 1, 1, 3, 7, 7, 0, 2, 0, 9, 6, 2, 6, 5, 6, 2, 0, 3];
const mystery4 = [4, 9, 2, 9, 8, 7, 7, 1, 6, 9, 2, 1, 7, 0, 9, 3];
const mystery5 = [4, 9, 1, 3, 5, 4, 0, 4, 6, 3, 0, 7, 2, 5, 2, 3];


// An array of all the arrays above
const batch = [valid1, valid2, valid3, valid4, valid5, invalid1, invalid2, invalid3, invalid4, invalid5, mystery1, mystery2, mystery3, mystery4, mystery5];

//testing processCards
const result = processCards(batch);
console.log('List of all the invalid cards: ', result.invalidCards);
console.log('Known companies with invalid cards: ' , result.companies);