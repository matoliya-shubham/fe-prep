let arr = [1, 2, 3, 4, 5, 6, 7];
let obj = { a: 1, b: 2, c: 3, d: 4 };
console.log(Object.entries(obj));
for (let i in obj) {
  console.log(i);
}
let str = "ccdg34BM";
for (let i = 0; i < str.length; i++) {
  console.log(str.charCodeAt(i));
}
console.log(str.startsWith("d"));
let k = 4;
let a = 2;
// a = 2;
arr[a++] = arr[--k]; // k = 3;
console.log(arr);
// pre and post works pre and post BEFORE USING ITS VALUE

console.log([5, 10, 2, 1, 3].slice(1));

function swap(arr, i, j) {
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

function partition(arr, start, end) {
  const pivot = arr[end];

  // elements lesser to pivot element will be at left side of it and which are greater than pivot element will be at right side of it.
  let i = -1; // make space for lesser elements then pivot
  // j iterate through all array
  // if any element > pivot ---> j++
  // if any element <= pivot ---> i++ --> swap(arr[i], arr[j])
  for (let j = start; i < arr.length - 2; j++) {
    if (arr[j] > arr[pivot]) continue;
    else {
      i++;
      swap(arr, i, j);
    }
  }
  // place pivot at correct position
  i++;
  swap(arr, pivot, i);
  return i;
}
function quickSort(arr, start, end) {
  if (arr.length <= 1) return arr;

  if (start < end) {
    const pvtidx = partition(arr);
  }
}

// 9620152362 simplilearn hr
// 9514184472
