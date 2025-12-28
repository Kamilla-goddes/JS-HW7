let arr1 = [1, 2, 3];
arr1[1] = 10;
console.log(arr1);

let arr2 = ["one", "two", "three"];
arr2.push("four");
console.log(arr2);

let arr3 = [1, 2, 3, 4, 5];
let sum = 0;
for (let i = 0; i < arr3.length; i++) {
    sum += arr3[i];
}
console.log(sum);

let arr4 = [1, 2, 3, 4, 5];
for (let i = 0; i < arr4.length; i++) {
    console.log(arr4[i]);
}

let arr5 = ["apple", "banana", "pear", "orange", "kiwi"];
for (let i = 0; i < arr5.length; i++) {
    if (arr5[i].length > 5) {
        console.log(arr5[i]);
    }
}

let arr6 = [5, 8, 12, 3, 20, 1, 7, 15, 9, 4];
let max = arr6[0];
for (let i = 1; i < arr6.length; i++) {
    if (arr6[i] > max) {
        max = arr6[i];
    }
}
console.log(max);

let arr7 = [1,2,3,4,5,6,7,8,9,10];
for (let i = 0; i < arr7.length; i++) {
    if (arr7[i] % 2 == 0) {
        console.log(arr7[i]);
    }
}
