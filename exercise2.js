function sum(num){
  if (typeof num !== 'number'){
    return "The value passed is not a number."
}
  let total = 0;
  for ( let i = 0; i <= num; i++){
    total  += i;
}
return total;
}
console.log(sum(7));
console.log(sum("Trey"));

function factorial(k){
  let wholenumber = 1;
  for ( let i = 1; i <= k; i++){
    wholenumber *= i;
  }
  return wholenumber
}
console.log(factorial(7));

function funkymaths(...arguments){
  const count = arguments.length;
  if (count === 2 ){
    return arguments[0] - arguments[1];
  }
  else if (count === 3){
    return arguments[0] + arguments[1] + arguments[2];
  }
  else if (count === 4){
    sum1 = arguments[0]+ arguments[1];
    sum2 = arguments[2] + arguments[3];
    division =  sum1 / sum2 ;
    return division 
  }
}
console.log(funkymaths(45, 37));
console.log(funkymaths(122, 300, 147));
console.log(funkymaths(15, 35 , 2, 3));

const numbers = [1, 2, 33, 45, 6, 44];
const oddnumb = [];
for (let i = 0; i <= numbers.length; i++){
  if (numbers[i] % 2 !== 0){
    oddnumb.push(numbers[i]);
  }
}
oddnumb.sort();
console.log(oddnumb);

const me = {
  firstName: "Khanya",
  lastName: "Mfunda",
  age: 20,
  favouriteColour: "Green",
  dreamCar: "Toyota Supra"
};
me.favouriteFood = "Mphokoqo";
delete me.age;
console.log(me);


