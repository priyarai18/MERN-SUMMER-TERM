const students = [
    { id: 1, name: "Aman", marks: 85, attendance: 92 },
    { id: 2, name: "Riya", marks: 38, attendance: 78 },
    { id: 3, name: "Karan", marks: 67, attendance: 81 },
    { id: 4, name: "Simran", marks: 91, attendance: 88 },
    { id: 5, name: "Rahul", marks: 45, attendance: 95 }
];

// 1. Passed Students
const passedStudents = students.filter(student => student.marks >= 40);

// 2. Add Grades
const gradedStudents = students.map(student => {
    let grade;

    if (student.marks >= 80) {
        grade = "A";
    } else if (student.marks >= 60) {
        grade = "B";
    } else if (student.marks >= 40) {
        grade = "C";
    } else {
        grade = "F";
    }

    return {
        ...student,
        grade
    };
});

// 3. Calculate Average Marks
const totalMarks = students.reduce(
    (sum, student) => sum + student.marks,
    0
);

const averageMarks = totalMarks / students.length;

// 4. Find Topper
const topper = students.reduce((top, student) =>
    student.marks > top.marks ? student : top
);

// 5. Display Results
console.log("===== PASSED STUDENTS =====");
passedStudents.forEach(student =>
    console.log(`${student.name} - ${student.marks}`)
);

console.log("\n===== STUDENT REPORT =====");
gradedStudents.forEach(student => {
    console.log(
        `ID: ${student.id}, Name: ${student.name}, Marks: ${student.marks}, Attendance: ${student.attendance}, Grade: ${student.grade}`
    );
});

console.log("\n===== CLASS AVERAGE =====");
console.log(averageMarks.toFixed(2));

console.log("\n===== TOPPER =====");
console.log(`${topper.name} - ${topper.marks}`);