/*

  Implement a radix sort in a function called radixSort.

  You'll probably need several functions
  
  You can implement it using a binary or decimal based bucketing but I'd recommend the decimal based buckets because
  it ends up being a lot more simple to implement.

*/

//rember: radix sort === no nums comparing, sort by individual digit places (bucketing technique)
//number of iterations == longest number in array (so for instance in array [5, 1236, 675] the longest is 1236 so, longestNumber = 4)

// helper when eg. numer = 1391, place = 0, should returns 1
function getDigit(number, place) {
  return Math.floor((number % Math.pow(10, place + 1)) / Math.pow(10, place))
}

//helper to get longestNumber in array. eg. array = [27, 1391, 4] should return longestNumber = 4
function getLongestNumber(array) {
  let longestNumber = 1;
  let largestNumber = 0;

  array.forEach(element => {
    if(element > largestNumber) {
      largestNumber = element;
    }
  });

  while(Math.floor(largestNumber/Math.pow(10, longestNumber)) !== 0) {
    longestNumber++;
  }

  return longestNumber;
}

function radixSort(array) {
  let sorterArr = array;
  // find longest number
  const longestNumber = getLongestNumber(array);

  //create how many buckets you need - an array of 10 arrays from (0 to 9)
  let buckets = [[],[],[],[],[],[],[],[],[],[]];

  //for loop how many iterations
  for(let i = 0; i < longestNumber; i++) {
    for(let j = 0; j < sorterArr.length; j++) {
      let digit = getDigit(sorterArr[j], i);
      buckets[digit].push(sorterArr[j]);
    }

    let afterBucketingtArr = [];
    buckets.forEach(element => {
      if (element.length > 0) {
        afterBucketingtArr.push(...element)
      }
    });
    sorterArr = afterBucketingtArr;
    buckets = [[],[],[],[],[],[],[],[],[],[]];
  }

  return sorterArr;
}

// unit tests
// do not modify the below code
describe("radix sort", function () {
  it("should sort correctly", () => {
    const nums = [
      20,
      51,
      3,
      801,
      415,
      62,
      4,
      17,
      19,
      11,
      1,
      100,
      1244,
      104,
      944,
      854,
      34,
      3000,
      3001,
      1200,
      633
    ];
    const ans = radixSort(nums);
    expect(ans).toEqual([
      1,
      3,
      4,
      11,
      17,
      19,
      20,
      34,
      51,
      62,
      100,
      104,
      415,
      633,
      801,
      854,
      944,
      1200,
      1244,
      3000,
      3001
    ]);
  });
  it("should sort 99 random numbers correctly", () => {
    const fill = 99;
    const nums = new Array(fill)
      .fill()
      .map(() => Math.floor(Math.random() * 500000));
    const ans = radixSort(nums);
    expect(ans).toEqual(nums.sort((a, b) => a - b));
  });
});
