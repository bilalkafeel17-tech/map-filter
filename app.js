let students = [
  { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
  { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
  { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },
  { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
  { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];

/// using map ///
const studentNames = students.map(students => students.name);
console.log(studentNames);


const studentMarks = students.map(students => students.marks);
console.log(studentMarks);


//  Add Pass/Fail Result //
// using map ///
[
{ id: 1, name: "Ali", marks: 85, result: "Pass" },
{ id: 2, name: "Ahmad", marks: 45, result: "Fail" },
{ id: 3, name: "Zubair", marks: 72, result: "Pass" },
{ id: 4, name: "Sara", marks: 95, result: "Pass" },
{ id: 5, name: "Hina", marks: 55, result: "Fail" }
];

const studentResults = students.map(student => {
  return {
    id: student.id, 
    name: student.name,
    marks: student.marks,
    result: student.marks >= 60 ? "Pass" : "Fail"
  };
});
console.log(studentResults);

// Convert Names to Uppercase //
// using map ///
const uppercaseNames = students.map(student => student.name.toUpperCase());
console.log(uppercaseNames);

// Part 2: filter() Questions //  
// Get Only Present Students // using filter ///
const presentStudents = students.filter(student => student.isPresent);
console.log(presentStudents);

// Get Only Passed Students // using filter ///
const passedStudents = students.filter(student => student.marks >= 60);
console.log(passedStudents);

// Get Only Failed Students // using filter ///
const failedStudents = students.filter(student => student.marks < 60);
console.log(failedStudents);

//Students Older Than 18// using filter ///
const olderThan18 = students.filter(student => student.age > 18);
console.log(olderThan18);

// ## Part 3: `map()` + `filter()` Combined

// Q9: Get Names of Passed Students//
const passedStudentNames = students
  .filter(student => student.marks >= 60)
  .map(student => student.name);
console.log(passedStudentNames); 

//  Get Names of Absent Students in Uppercase //
const absentStudentNamesUppercase = students
  .filter(student => !student.isPresent)
  .map(student => student.name.toUpperCase());
console.log(absentStudentNamesUppercase);

// Get IDs of Present Students // 
const presentStudentIDs = students
  .filter(student => student.isPresent)
  .map(student => student.id);
console.log(presentStudentIDs);
