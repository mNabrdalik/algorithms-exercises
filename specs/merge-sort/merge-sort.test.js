/*
  Write a function that performs mergesort
  Name the function mergeSort
  It will take in a array of numbers and return a sorted array numbers

  You'll need to write more than just one function
*/

const mergeSort = (nums) => {

  if(nums.length > 1) {
    const cutToHalf = Math.ceil(nums.length / 2);
    const leftArr = mergeSort(nums.slice(0, cutToHalf));
    const rightArr = mergeSort(nums.slice(cutToHalf, nums.length ));

    return merge(leftArr, rightArr);
  } else {
    return nums;
  }
};

const merge = (left, right) => {
  let sortedArr = [];
  let i = 0
  let j = 0;

  while (i < left.length && j < right.length) {
    if(left[i] < right[j]) {
      sortedArr.push(left[i]);
      i++;
    } else {
      sortedArr.push(right[j]);
      j++;
    }
  }

  while (i < left.length) {
    sortedArr.push(left[i]);
    i++;
  }

  while (j < right.length) {
    sortedArr.push(right[j]);
    j++;
  }

  return sortedArr;
}

// unit tests
// do not modify the below code
test("merge sort", function () {
  const nums = [10, 5, 3, 8, 2, 6, 4, 7, 9, 1];
  const ans = mergeSort(nums);
  expect(ans).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});
