// Assignment 3 - Question 1: Student Marks Management

const marks = [78, 45, 32, 90, 65];

// Display all original marks using forEach()
console.log("Original Marks:");
marks.forEach((mark, index) => {
    console.log(`Student ${index + 1}: ${mark}`);
});

// Create an array of students who passed (40 or above)
const passedStudents = marks.filter(mark => mark >= 40);

// Add 5 grace marks to every student using map()
const updatedMarks = marks.map(mark => mark + 5);

// Calculate average marks using reduce()
function calculateAverage() {
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    return total / marks.length;
}

// Display the required results
console.log("Original Marks:", marks.join(", "));
console.log("Passed Students:", passedStudents.join(", "));
console.log("Updated Marks:", updatedMarks.join(", "));
console.log("Average Marks:", calculateAverage());
