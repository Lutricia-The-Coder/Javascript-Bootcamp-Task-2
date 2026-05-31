
let students = [];


const form = document.getElementById("studentForm");
const resultDiv = document.getElementById("result");
const studentList = document.getElementById("studentList");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    
    const name = document.getElementById("studentName").value;
    const mark = parseInt(document.getElementById("studentMark").value);

   
    if (name.trim() === "") {
        alert("Please enter a student name.");
        return;
    }

    if (isNaN(mark) || mark < 0 || mark > 100) {
        alert("Please enter a mark between 0 and 100.");
        return;
    }

    let result;
    let grade;

  
    if (mark >= 80 && mark <= 100) {
        result = "PASS";
        grade = "Distinction";
    }
    else if (mark >= 65) {
        result = "PASS";
        grade = "Merit";
    }
    else if (mark >= 50) {
        result = "PASS";
        grade = "Pass";
    }
    else {
        result = "FAIL";
        grade = "Fail";
    }

    resultDiv.innerHTML =
        "<h3>Result</h3>" +
        "<p><strong>Name:</strong> " + name + "</p>" +
        "<p><strong>Mark:</strong> " + mark + "</p>" +
        "<p><strong>Status:</strong> " + result + "</p>" +
        "<p><strong>Grade:</strong> " + grade + "</p>";

    if (result === "PASS") {
        resultDiv.className = "pass";
    } else {
        resultDiv.className = "fail";
    }

    students.push({
        name: name,
        mark: mark,
        result: result,
        grade: grade
    });

  
    const listItem = document.createElement("li");

    listItem.textContent =
        name + " - " +
        mark + "% - " +
        result + " (" + grade + ")";

    studentList.appendChild(listItem);

    form.reset();
});