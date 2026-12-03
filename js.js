const user = {
  name: 'Mango',
  age: 20,
  hobby: 'html',
  premium: true,
};

user.mood = 'happy';
user.hobby = 'skydiving';
user.premium = false;

const { name, age, hobby, premium, mood } = user;
console.log({ name, age, hobby, premium, mood });

const keys = Object.keys(user);
for (const key of keys) {
  console.log(`${key}:${user[key]}`);
}




const countProps = function (obj) {
  const { length } = Object.keys(obj);
  return length;
};

console.log(countProps({})); 
console.log(countProps({ name: 'Mango', age: 2 })); 
console.log(countProps({ mail: 'poly@mail.com', isOnline: true, score: 500 })); 







const findBestEmployee = function (employees) {
  let bestEmployee = '';
  let maxTasks = 0;

  for (const [name, tasks] of Object.entries(employees)) {
    if (tasks > maxTasks) {
      maxTasks = tasks;
      bestEmployee = name;
    }
  }

  return bestEmployee;
};

console.log(
  findBestEmployee({
    ann: 29,
    david: 35,
    helen: 1,
    lorence: 99,
  }),
);

console.log(
  findBestEmployee({
    poly: 12,
    mango: 17,
    ajax: 4,
  }),
);






const countTotalSalary = function (employees) {
  let total = 0;

  for (const salary of Object.values(employees)) {
    total += salary;
  }

  return total;
};

console.log(countTotalSalary({}));
console.log(
  countTotalSalary({
    mango: 100,
    poly: 150,
    alfred: 80,
  }),
);





const products = [
  { name: 'Радар', price: 1300, quantity: 4 },
  { name: 'Сканер', price: 2700, quantity: 3 },
  { name: 'Дроїд', price: 400, quantity: 7 },
  { name: 'Захоплення', price: 1200, quantity: 2 },
];

const getAllPropValues = function (arr, prop) {
  const values = [];

  for (const item of arr) {
    if (prop in item) {
      const { [prop]: value } = item;
      values.push(value);
    }
  }

  return values;
};

console.log(getAllPropValues(products, 'name'));
console.log(getAllPropValues(products, 'quantity')); 
console.log(getAllPropValues(products, 'category'));




const allProducts = [
  { name: 'Радар', price: 1300, quantity: 4 },
  { name: 'Сканер', price: 2700, quantity: 3 },
  { name: 'Дроїд', price: 400, quantity: 7 },
  { name: 'Захоплення', price: 1200, quantity: 2 },
];

const calculateTotalPrice = function (allProdcuts, productName) {
  for (const product of allProdcuts) {
    const { name, price, quantity } = product;

    if (name === productName) {
      return price * quantity;
    }
  }

  return 0;
};

console.log(calculateTotalPrice(allProducts, 'Радар'));
console.log(calculateTotalPrice(allProducts, 'Дроїд')); 
console.log(calculateTotalPrice(allProducts, 'Невідомий'));