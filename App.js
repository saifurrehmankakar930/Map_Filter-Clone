








// Array Loops questions:
// 1. Use map() to double each number in the array: [1, 2, 3, 4, 5].
const div = document.querySelector('div');
const h3 = document.querySelector('h3');
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
console.log(doubled); 
h3.innerHTML += `</br><span> ${doubled}</span>`;





















// 2. Use map() to convert an array of strings to uppercase: ["apple", "banana", "cherry"].
const fruits = ["apple", "banana", "cherry"];
const uppercased = fruits.map(fruit => fruit.toUpperCase());
console.log(uppercased);
h3.innerHTML += `</br></br><span> ${uppercased}</span>`;
























// 3. Use map() to extract the names from an array of objects: [{name: "Alice"}, {name: "Bob"}, {name: 
// "Charlie"}].
const people = [{name: "Saif"}, {name: "M.Hamad"}, {name: "Irfan"}];
const names = people.map(person => person.name);
console.log(names);
h3.innerHTML += `</br></br><span> ${names}</span>`;


























// 4. Use map() to return the length of each word in the array: ["dog", "elephant", "tiger"].
const animals = ["dog", "elephant", "tiger"];
const lengths = animals.map(animal => animal.length);
console.log(lengths);
h3.innerHTML += `</br></br><span> ${lengths}</span>`;




















// 5. Use map() to add a suffix -done to each task in an array: ["task1", "task2", "task3"].
const tasks = ["task1", "task2", "task3"];
const completedTasks = tasks.map(task => task + "-done");
console.log(completedTasks);
h3.innerHTML += `</br></br><span> ${completedTasks}</span>`;




















// 6. Use map() to square each number in an array: [2, 4, 6, 8].
const nums = [2, 4, 6, 8];
const squared = nums.map(num => num * num);
console.log(squared); 
h3.innerHTML += `</br></br><span> ${squared}</span>`;















// 7. Use map() to convert an array of prices to strings with a $ sign.
const prices = [10, 20, 30, 40];
const priceStrings = prices.map(price => `$${price}`);
console.log(priceStrings);
h3.innerHTML += `</br></br><span> ${priceStrings}</span>`;




















// 8. Use map() to format an array of dates into readable strings.
const dates = [new Date(2020, 0, 1), new Date(2021, 5, 15), new Date(2022, 11, 31)];
const formattedDates = dates.map(date => date.toDateString());
console.log(formattedDates);
h3.innerHTML += `</br></br><span> ${formattedDates}</span>`;
















// 9. Use map() to create an array of booleans indicating if each number is even.
const nums2 = [1, 2, 3, 4, 5];
const isEven = nums2.map(num => num % 2 === 0);
console.log(isEven);
h3.innerHTML += `</br></br><span> ${isEven}</span>`;






















// 10. Use map() to append the index to each string in an array.
const items = ["a", "b", "c", "d"];
const indexedItems = items.map((item, index) => `${item}${index}`);
console.log(indexedItems); 
h3.innerHTML += `</br></br><span> ${indexedItems}</span>`;   
















// 11. Use filter() to keep only the even numbers: [1, 2, 3, 4, 5, 6].
const mixedNumbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = mixedNumbers.filter(num => num % 2 === 0);
console.log(evenNumbers); 
h3.innerHTML += `</br></br><span> ${evenNumbers}</span>`;
















// 12. Use filter() to remove all negative numbers from an array: [-3, 4, -1, 7, -5].
const mixedNums = [-3, 4, -1, 7, -5];
const positiveNums = mixedNums.filter(num => num >= 0);
console.log(positiveNums); 
h3.innerHTML += `</br></br><span> ${positiveNums}</span>`;















// 13. Use filter() to get names longer than 4 characters: ["Joe", "Elizabeth", "Tom", "Anna"].
const nameList = ["M.Amad", "Saif", "Aftab", "Irfan"];
const longNames = nameList.filter(name => name.length > 4);
console.log(longNames); 
h3.innerHTML += `</br></br><span> ${longNames}</span>`;


















// 14. Use filter() to find all users who are active: [{name: "Saif", active: true}, {name: "Bob", 
// active: false}].
const users = [{name: "Saif", active: true}, {name: "Bob", active: false}];
const activeUsers = users.filter(user => user.active);
console.log(activeUsers);
h3.innerHTML += `</br></br><span> ${JSON.stringify(activeUsers)}</span>`; 














// 15. Use filter() to get all words starting with the letter "a".
const words = ["apple", "banana", "avocado", "cherry", "apricot"];
const aWords = words.filter(word => word.startsWith("a"));
console.log(aWords);
h3.innerHTML += `</br></br><span> ${aWords}</span>`;













// 16. Use filter() to keep only numbers greater than 10.
const numArray = [5, 12, 8, 20, 3, 15];
const greaterThanTen = numArray.filter(num => num > 10);
console.log(greaterThanTen);
h3.innerHTML += `</br></br><span> ${greaterThanTen}</span>`; 













// 17. Use filter() to remove all falsy values from an array.
const mixedValues = [0, "hello", false, 42, "", null, "world", undefined];
const truthyValues = mixedValues.filter(value => Boolean(value));
console.log(truthyValues); 
h3.innerHTML += `</br></br><span> ${truthyValues}</span>`;












// 18. Use filter() to get strings that include the word "code".
const phrases = ["I love to code", "JavaScript is fun", "Coding is great", "Hello world"];
const codePhrases = phrases.filter(phrase => phrase.includes("code"));
console.log(codePhrases);
h3.innerHTML += `</br></br><span> ${codePhrases}</span>`;














// 19. Use filter() to exclude null or undefined values.
const arrayWithNulls = [1, null, 2, undefined, 3, null, 4];
const withoutNulls = arrayWithNulls.filter(value => value != null);
console.log(withoutNulls);
h3.innerHTML += `</br></br><span> ${withoutNulls}</span>`;
























// 20. Use filter() to return products with price less than 100: [{name: "Phone", price: 99}, 
// {name: "Tablet", price: 120}].
const products = [{name: "Phone", price: 59000}, {name: "Tablet", price: 82000}];
const affordableProducts = products.filter(product => product.price < 70000);
console.log(affordableProducts);
h3.innerHTML += `</br></br><span> ${JSON.stringify(affordableProducts)}</span>`;


















// 21. Use reduce() to sum all numbers in an array: [1, 2, 3, 4].
const numsToSum = [1, 2, 3, 4];
const sum = numsToSum.reduce((acc, curr) => acc + curr, 0);
console.log(sum); 
h3.innerHTML += `</br></br><span> ${sum}</span>`;















// 22. Use reduce() to find the maximum number in an array.
const numsToMax = [5, 3, 8, 1, 4];
const maxNum = numsToMax.reduce((max, curr) => (curr > max ? curr : max), numsToMax[0]);
console.log(maxNum);
h3.innerHTML += `</br></br><span> ${maxNum}</span>`;











// 23. Use reduce() to count how many times each element appears: ["apple", "banana", "apple", 
// "orange", "banana"].
const allFruits = ["apple", "banana", "apple", "orange", "banana"];
const fruitCount = allFruits.reduce((count, fruit) => {
  count[fruit] = (count[fruit] || 0) + 1;
  return count;
}, {});
console.log(fruitCount);
h3.innerHTML += `</br></br><span> ${JSON.stringify(fruitCount)}</span>`;

