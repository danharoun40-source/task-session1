const patients = [
    { name: "Ali", severity: 5, hasData: true, condition: "normal" },
    { name: "Sara", severity: 3, hasData: true, condition: "critical" },
    { name: "Omar", severity: 4, hasData: false, condition: "normal" },
    { name: "Mona", severity: 2, hasData: true, condition: "normal" },
    { name: "Ahmed", severity: 4, hasData: true, condition: "normal" }
];

let treatedImmediately = [];
let normalTreated = [];
let missingDataList = [];

for (let i = 0; i < patients.length; i++) {

    if (patients[i].hasData === false) {
        missingDataList.push(patients[i]);
    }

    else if (patients[i].condition === "critical") {
        treatedImmediately.push(patients[i]);
    }

    else {
        normalTreated.push(patients[i]);
    }
}

normalTreated.sort((a, b) => b.severity - a.severity);

console.log("Treated Immediately:");
treatedImmediately.forEach(patient => console.log(patient));

console.log("Normal Patients:");
normalTreated.forEach(patient => console.log(patient));

console.log("Missing Data:");
missingDataList.forEach(patient => console.log(patient));




// Check if Array is Sorte
console.log("Check if Array is Sorted:")
function isSorted(arr) {

    for (let i = 0; i < arr.length - 1; i++) {

        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }

    return true;
}

console.log(isSorted([1, 2, 3, 4]));
console.log(isSorted([1, 5, 3, 7]));


// Return Numbers Greater Than a Value
console.log("Return Numbers Greater Than a Value")
function greaterThan(arr, value) {

    let result = [];

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] > value) {
            result.push(arr[i]);
        }

    }

    return result;
}

console.log(greaterThan([2, 8, 4, 10, 3], 5));

// Plus One
console.log("Plus One: ")
function plusOne(digits) {

    for (let i = digits.length - 1; i >= 0; i--) {

        if (digits[i] < 9) {
            digits[i]++;
            return digits;
        }

        digits[i] = 0;
    }

    digits.unshift(1);

    return digits;
}

console.log(plusOne([1, 2, 3]));
console.log(plusOne([9, 9, 9]));



// Remove Duplicates from Sorted Array 
console.log("Remove Duplicates from Sorted Array : ")
function removeDuplicates(arr) {

    let result = [];

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] !== arr[i - 1]) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(removeDuplicates([1, 1, 2, 2, 3, 4, 4]));