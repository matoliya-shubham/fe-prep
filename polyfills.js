// polyfills
// 1. map
/**
    TBR:
    if we dont pass thisArg inside our implementation of map then it will refer to default context i.e.
    window object inside non-strict mode
    undefined inside strict mode
    Hence we need to pass context on which we want to call this 
    const multiplierObj = {
    multiplier: 3,
    multiply(n) {
    return n * this.multiplier; // depends on `this`
    }
    console.log(myMap(nums, multiplierObj.multiply)); // ❌ this is undefined
    console.log(myMap(nums, multiplierObj.multiply, multiplierObj)); // ✅ [3, 6, 9]
};
 */
// Basic implementation
function multiplyByThisFactor(n) {
  return n * this.factor;
}
function myMap(dataArray, callback, context) {
  let resultArray = [];

  for (let i = 0; i < dataArray.length; i++) {
    let newValue = callback.call(context, dataArray[i]);
    resultArray.push(newValue);
  }

  return resultArray;
}
const data = [1, 2, 3, 4, 5, 6];
let context = { factor: 2 };
console.log(myMap(data, multiplyByThisFactor, context));

// Adding method to prototype chain
// Note: when we call our method on an array then in our method value of this will point to that array
// In map method callback receive 3 args which is value, index and array hence we are passing all of them
// we will provide some if checks in it
function squareOfNumber(num) {
  return num * num;
}

Array.prototype.myMap = function (callback) {
  // this --> arr[1, 2, 3, 4, 5, 6] in this case
  if (typeof callback !== "function") {
    throw TypeError("callback is not function");
  }
  let finalArray = [];
  for (let i = 0; i < this.length; i++) {
    if (this.hasOwnProperty(i)) {
      let newVal = callback(this[i], i, this);
      finalArray.push(newVal);
    }
  }
  return finalArray;
};

const arr = [1, 2, 3, 4, 5, 6];
console.log(arr.myMap(squareOfNumber));

// official implementation
// map method can be called inside an object also if it has length key this is possible because map does not use for loop
// it used while loop to do processing
// if any array has empty slots means it has some keys missing hence from while loop we are changing only those keys which are present

Array.prototype.myMap2 = function (callback) {
  // this --> arr[1, 2, 3, 4, 5, 6] in this case
  if (typeof callback !== "function") {
    throw TypeError("callback is not function");
  }
  let finalArray = new Array(this.length); // this will give array with empty slots no indecies defined
  let flag = 0;
  while (flag < this.length) {
    if (this.hasOwnProperty(flag)) {
      let newVal = callback(this[flag], flag, this);
      finalArray[flag] = newVal;
    }
    flag++;
  }
  return finalArray;
};

const arr2 = [1, 2, 3, 4, 5, 6];
console.log("MAP RESULT: ", arr.myMap2(squareOfNumber));

// 2. filter

Array.prototype.myFilter = function (callback, thisArg) {
  //  this --> array on which we are calling it
  if (typeof callback !== "function") {
    throw TypeError("callback passed is not a function");
  }
  let result = [];
  let flag = 0;
  while (flag < this.length) {
    // Below line will check if array is a sparse array or not
    // A sparse array is an array with index having undefined value
    if (this.hasOwnProperty(flag)) {
      if (callback.call(thisArg, this[flag], flag, this)) {
        result.push(this[flag]);
      }
    }
    flag++;
  }

  return result;
};

function isOdd(elem) {
  return elem % 2 === 1;
}
console.log("FILTER RESULT: ", [1, 4, 6, 13, 12, 16, 15, 20].myFilter(isOdd));

// 3. reduce
Array.prototype.myReduce = function (callback, initialValue) {
  // this --> point to array on which we are calling it
  if (typeof callback !== "function") {
    throw TypeError("Callback is not a function");
  }
  // TBR in case of reduce method
  const hasInit = arguments.length > 1;
  if (this.length === 0 && !hasInit) {
    throw new TypeError("Reduce of empty array with no initial value");
  }

  let accumulator = hasInit ? initialValue : this[0];
  let startIndex = hasInit ? 0 : 1;
  let flag = startIndex;
  while (flag < this.length) {
    if (this.hasOwnProperty(flag)) {
      accumulator = callback(accumulator, this[flag], flag, this);
    }
    flag++;
  }
  return accumulator;
};

function sumOfAllNumbers(accumulator, elem, index, array) {
  return elem + accumulator;
}

console.log("REDUCE RESULT: ", [1, 2, 3, 4, 5, 6, 7].myReduce(sumOfAllNumbers));

// 4. slice
// array indexing:
// 0,1,2,3,4 (+ve indexing)
// -5,-4,-3,-2,-1 (-ve indexing)
// if slice will be called without args it will return array by creating a shallow copy
// Returns a shallow copy of a portion of an array without modifying the original.
// start: Index to start from (inclusive)
// end: Index to stop (exclusive)
Array.prototype.mySlice = function (start, end) {
  // this --> point to array on which we are calling this method
  const length = this.length;
  if (start === undefined) {
    start = 0;
  } else if (start < 0) {
    let newIdx = start + length;
    start = Math.max(newIdx, 0);
  } else {
    start = Math.min(length, start);
  }
  if (end === undefined) {
    end = length;
  } else if (end < 0) {
    let newIdx = end + length;
    end = Math.max(end, newIdx);
  } else {
    end = Math.min(length, end);
  }

  let result = [];
  while (start < end) {
    if (this.hasOwnProperty(start)) {
      result.push(this[start]);
    }
    start++;
  }
  return result;
};
console.log("SLICE RESULT: ", [1, 2, 3, 4, 5].mySlice(-4));

// 5. splice
// Modifies the original array by adding or removing elements.
// array.splice(start, deleteCount, item1, item2, ...)
// start: Index to start modifying
// deleteCount: How many elements to remove
// item1, item2, ...: Elements to add at start
// [1, 2, 3, 4, 5].splice(1, 1, "a", "b") --> [1, 'a', 'b', 3, 4, 5]

Array.prototype.mySplice = function (start, deleteCount, ...itemsToAdd) {
  const length = this.length;
  if (start === undefined) {
    start = 0;
  } else if (start < 0) {
    let newIdx = length + start;
    start = Math.max(newIdx, 0);
  } else {
    Math.min(length, start);
  }
  if (!deleteCount || deleteCount < 0) {
    deleteCount = 0;
  } else {
    deleteCount = Math.min(deleteCount, length - start);
  }
  let removed = [];
  // remove items
  for (let i = 0; i < deleteCount; i++) {
    removed.push(this[i + start]);
  }

  let tail = [];
  // store items after removed items
  for (let i = start + deleteCount; i < length; i++) {
    tail.push(this[i]);
  }

  // add new items
  let k = start;
  for (let i = 0; i < itemsToAdd.length; i++) {
    this[k] = itemsToAdd[i];
    k++;
  }

  // add remaining tail items
  for (let i = 0; i < tail.length; i++) {
    this[k] = tail[i];
    k++;
  }

  this.length = k;
  return removed;
};
let arrToSplice = [1, 2, 3, 4, 5];
console.log("SPLICE RESULT", arrToSplice.mySplice(1, 1, "a", "b"), arrToSplice); // [2] [1, 'a', 'b', 3, 4, 5]

// 6. flat
// we want to implement function to flat array with some depth control
// it will be a recursive call if we found an array with depth level one less

Array.prototype.flatten = function (depth) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    if (Array.isArray(this[i]) && depth > 0) {
      // important
      result.push(...this[i].flatten(depth - 1));
    } else {
      result.push(this[i]);
    }
  }
  return result;
};

console.log("FLATTEN: ", [1, 2, [3, 4, [5, 6, 7, [8, 9]]]].flatten(5));
console.log("FLATTEN ORIGINAL: ", [1, 2, [3, 4, [5, 6, 7, [8, 9]]]].flat(5));

// 7. String to object
// Input = a.b.c.d.e
// Output: {a: {b: {c: {d: e}}}}

function stringToObjectRecursive(str, index = 0, key = "", obj = {}) {
  // Base case: end of string
  if (index === str.length) {
    return { [key]: key };
  }

  // If current char is '.', finalize current key and go deeper
  if (str[index] === ".") {
    return { [key]: stringToObjectRecursive(str, index + 1, "", obj) };
  }

  // Accumulate current key
  return stringToObjectRecursive(str, index + 1, key + str[index], obj);
}
console.log("strToObj: ", stringToObjectRecursive("a.b.c.d.e"));

console.log("hello");
Input: [2, 1, 4, 5, 3];
Output: [0, 2, 2, 2, 5];

let array = [2, 1, 3, 5, 4, 5, 3];

function checkMissingNumber(arr) {
  let result = 0;
  for (i = 0; i < arr.length; i++) {
    if (i + 1 === arr[i]) result++;
  }
  return result;
}

function getOrderedChunks(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let sortedPart = arr.slice(0, i + 1).sort();
    let res = checkMissingNumber(sortedPart);
    result.push(res);
  }
  return result;
}

// let array = [2, 1, 3, 5, 4, 5, 3];
function getContinuousChunkProgress(arr) {
  const received = new Set();
  const result = [];
  let currentMax = 0;

  for (let chunk of arr) {
    received.add(chunk);

    // Move currentMax forward if next chunk exists
    while (received.has(currentMax + 1)) {
      currentMax++;
    }

    result.push(currentMax);
  }

  return result;
}
console.log("ordered chunks: ", getContinuousChunkProgress(array));
