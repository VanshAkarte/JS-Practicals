
document.addEventListener('DOMContentLoaded', () => {

    const marksInput = document.getElementById('marksInput');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultParagraph = document.getElementById('result');

    calculateBtn.addEventListener('click', () => {
        const marks = parseFloat(marksInput.value);
        let grade = '';

        if (isNaN(marks) || marks < 0 || marks > 100) {
            resultParagraph.textContent = 'Please enter a valid mark between 0 and 100.';
            resultParagraph.style.color = 'red';
            return; 
        }

        if (marks > 90) {
            grade = 'A+';
        } else if (marks >= 81 && marks <= 90) {
            grade = 'A';
        } else if (marks >= 66 && marks <= 80) {
            grade = 'B';
        } else if (marks >= 50 && marks <= 65) {
            grade = 'C';
        } else {
            grade = 'F (Study hard)';
        }

        resultParagraph.textContent = `Your Grade is: ${grade}`;
        resultParagraph.style.color = '#e86642ff'; // Reset color to default blue
    });

});