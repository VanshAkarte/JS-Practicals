// 1. GET HTML ELEMENTS
// This connects our script to the elements on the page.
const numberInputEl = document.getElementById('number-input');
const calculateBtn = document.getElementById('calculate-btn');
const arrayDisplayEl = document.getElementById('array-display');
const minResultEl = document.getElementById('min-result');
const maxResultEl = document.getElementById('max-result');

// 2. CREATE A FUNCTION TO RUN THE LOGIC
// This function will run every time the button is clicked.
const findMinMax = () => {
    // Get the raw text from the input box
    const inputText = numberInputEl.value;

    // If the input is empty, show a message and stop
    if (!inputText) {
        arrayDisplayEl.textContent = 'Please enter some numbers.';
        minResultEl.textContent = '...';
        maxResultEl.textContent = '...';
        return;
    }

    // Convert the input string into a clean array of numbers
    const numbers = inputText
        .split(',') // Split the string by commas -> ["67", " 12", "99"]
        .map(item => item.trim()) // Remove extra spaces -> ["67", "12", "99"]
        .filter(item => item !== '') // Remove empty items if a user types ",,"
        .map(item => parseFloat(item)) // Convert each string to a number -> [67, 12, 99]
        .filter(item => !isNaN(item)); // Remove any non-numeric entries like "abc"

    // Check if the final array has any valid numbers
    if (numbers.length === 0) {
        arrayDisplayEl.textContent = 'No valid numbers found. Please check your input.';
        minResultEl.textContent = '...';
        maxResultEl.textContent = '...';
        return;
    }

    // Find the min and max values using the Math object
    const minValue = Math.min(...numbers);
    const maxValue = Math.max(...numbers);

    // Display the results on the page
    arrayDisplayEl.textContent = numbers.join('  •  ');
    minResultEl.textContent = minValue;
    maxResultEl.textContent = maxValue;
};

// 3. ATTACH THE FUNCTION TO EVENTS
// Listen for clicks on the "Calculate" button
calculateBtn.addEventListener('click', findMinMax);

// Also, listen for the "Enter" key press in the input field for convenience
numberInputEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        findMinMax();
    }
});