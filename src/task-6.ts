function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

// 1
// "a"
// console.log(getFirstElement<number>([1, 2, "3"]));
// true
console.log(getFirstElement<number>([1, 2, 3]));
console.log(getFirstElement<string>(["a", "b", "c"]));
console.log(getFirstElement<boolean>([true, false, true]));
// console.log(getFirstElement(["a", "b", 3]));
