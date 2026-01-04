function uniteUnique(...arrays) {
  let result = [];
  for(let arr of arrays) {
    for(let i = 0; i < arr.length; i++) {
      if (result.includes(arr[i])) {
        continue;
      } else {
        result.push(arr[i]);
      }
    }
  }
  return result;
}

console.log(uniteUnique([1, 2, 4], [2, 3, 5]));
console.log(uniteUnique([2, 2, 4, 4], [2, 6, 3, 5]));
console.log(uniteUnique([1, 2, 4], [2, 4, 3, 5]));
console.log(uniteUnique([1, 3, 5, 2, 4], [2, 3, 5]));
console.log(uniteUnique([5, 2, 4], [2, 4, 6, 3, 5]));
console.log(uniteUnique([7, 2, 4], [2, 7, 4, 3, 5]));

