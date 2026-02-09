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

console.log("ordered chunks: ", getOrderedChunks(array));
