const colors=["Red","Blue","Green","Yellow","Black"];
console.log(colors.length);


const futer=["Apple","Mango","Banana"];
const result=futer.toString();
console.log(result);


const letters=["A","B","C","D"];
console.log(letters.at(2));


const word= ["learning" ,"javascript", "is", "fun"];
const sentence = word. join(" ");
console.log(sentence);



const item =["pen","pencil","eraser","sharpener"];
item.pop();
console.log(item);


const items = ["pen", "pencil", "earaser"];
items.push("marker");
console.log(items);


const cities =["dhaka","chittagong","khulna"];
cities.shift ();
console.log(cities);


const cities1 = ["chittagong","khulna"]
cities1.unshift("rajshahi");
console.log (cities1);




const array1=["a","b","c"];
const array2 =["d","e"];
 const combinedArray = array1.concat(array2);
 console.log (combinedArray);


 const numbers= [10,20,30,40,50,60,];
 const slicedArray = numbers.slice(1, 4);
console.log(slicedArray);


const arr =[10,20,30,40];
delete arr [1];
console.log(arr);



const arr1 = [1, 2, 3, 4, 5];
arr.copyWithin(3, 0, 2);
console.log(arr);



const nestedArray = [1, [2, 3], [4, [5]]];
const flatArray = nestedArray.flat(2);
console.log(flatArray);



const numbers1 = [10, 20, 30, 40, 50];
numbers.splice(2, 2, 99, 100);
console.log(numbers);




let a = [1, 2, 3, 4, 5];
let b = a.slice(1, 4);
let c = a.splice(1, 4);
console.log(a, b, c);



const fruits = ["apple", "banana", "cherry"];

const newFruits = fruits.toSpliced(1, 1);

console.log("fruits =", fruits);
console.log("newFruits =", newFruits);




const originalArray = ["JS", "love", "I"];
const reversedArray = [];





while (originalArray.length > 0) {
  const item = originalArray.pop();    
  reversedArray.push(item);             

}
console.log(reversedArray); 




const arr4 = ["a", ["c", "d"], "e"];
console.log(arr4[1][0]); 