// Reverse string (keeps spaces)
function reverseString() {
  let str = document.getElementById("reverseInput").value;
  let reversed = "";

  // Using substring() to reverse
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str.substring(i, i + 1);
  }

  document.getElementById("reverseResult").innerText = "Reversed String: " + reversed;
}

// Count vowels in paragraph
function countVowels() {
  let text = document.getElementById("vowelInput").value.toLowerCase();

  // Replace punctuation for clean splitting
  text = text.replace(/[.,!?]/g, "");

  // Split text into words
  let words = text.split(" ");

  let vowels = "aeiou";
  let count = 0;

  // Using substring() and indexOf()
  for (let i = 0; i < words.length; i++) {
    for (let j = 0; j < words[i].length; j++) {
      if (vowels.indexOf(words[i].substring(j, j + 1)) !== -1) {
        count++;
      }
    }
  }

  document.getElementById("vowelResult").innerText = "Total Vowels: " + count;
}
