//Способ 1
function func1(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(func(2)(3)(5));

//Способ 2
const func2 = (a) => (b) => (c) => a + b + c;

console.log(func2(2)(3)(5));
