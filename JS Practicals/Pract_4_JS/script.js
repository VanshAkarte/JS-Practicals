document.addEventListener('DOMContentLoaded', () => {
    const numberInput = document.getElementById('numberInput');
    const checkBtn = document.getElementById('checkBtn');
    const resultDiv = document.getElementById('result');

   
    function reverseNumber(num) {
        let reversedNum = 0;
        let originalNum = num;

        while (originalNum > 0) {
            const lastDigit = originalNum % 10;
            reversedNum = (reversedNum * 10) + lastDigit;
            originalNum = Math.floor(originalNum / 10);
        }
        return reversedNum;
    }

    function checkPalindrome() {
        const inputValue = numberInput.value;

        
        if (inputValue === '') {
            resultDiv.textContent = 'Please enter a number.';
            resultDiv.style.color = '#ca8a04'; 
            return;
        }

        const num = parseInt(inputValue, 10);

        if (isNaN(num) || num < 0) {
            resultDiv.textContent = 'Please enter a valid non-negative number.';
            resultDiv.style.color = '#dc2626'; 
            return;
        }
        
        
        resultDiv.style.color = '#1f2937'; 

        // --- Palindrome Logic ---
        const reversed = reverseNumber(num);

        if (num === reversed) {
            resultDiv.innerHTML = `<span style="font-weight: 700; color: #16a34a;">${num}</span> is a palindrome! 🎉`;
        } else {
            resultDiv.innerHTML = `<span style="font-weight: 700; color: #dc2626;">${num}</span> is not a palindrome.`;
        }
    }


    checkBtn.addEventListener('click', checkPalindrome);

    
    numberInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            checkPalindrome();
        }
    });
});