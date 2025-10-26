const input = document.getElementById("emojiInput");
const searchBtn = document.getElementById("searchBtn");
const resultBox = document.getElementById("resultBox");
const emojiDisplay = document.getElementById("emojiDisplay");
const meaning = document.getElementById("meaning");
const description = document.getElementById("description");
const tip = document.getElementById("tip");

searchBtn.addEventListener("click", () => {
  const emoji = input.value.trim();
  if(emojiDB[emoji]){
    emojiDisplay.textContent = emoji;
    meaning.textContent = emojiDB[emoji].bangla;
    description.textContent = emojiDB[emoji].description;
    tip.textContent = emojiDB[emoji].tip;
    resultBox.style.display = "block";
  } else {
    emojiDisplay.textContent = "❓";
    meaning.textContent = "এই emoji ডাটাবেসে নেই।";
    description.textContent = "";
    tip.textContent = "";
    resultBox.style.display = "block";
  }

const input = document.getElementById("emojiInput");

input.addEventListener("input", () => {
    let value = input.value;

    // emoji detection regex
    const emojiRegex = /\p{Extended_Pictographic}/gu;
    const emojis = value.match(emojiRegex);

    if (emojis && emojis.length > 1) {
        // শুধু প্রথম emoji রাখবে
        input.value = emojis[0];
    }
});


});







//.................................. this code by Google Gemini..............................................................



// অটোমেটিক সার্চ করার জন্য ইনপুট ইভেন্ট যুক্ত করা
input.addEventListener("input", () => {
    const emoji = input.value.trim();
    if (emoji.length > 0) {
        // একটি ছোট ডিলে (debounce) যোগ করতে পারেন, যাতে প্রতি কি-প্রেসে সার্চ না হয়
        setTimeout(() => {
            searchEmoji(emoji);
        }, 300); 
    } else {
        resultBox.style.display = "none";
    }
});


// 'Enter' চাপলে সার্চ করার জন্য ইভেন্ট যুক্ত করা
input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchEmoji(input.value.trim());
    }
});


// Search বাটনের ক্লিক ইভেন্টে সরাসরি searchEmoji ফাংশনকে কল করা
searchBtn.addEventListener("click", () => {
    searchEmoji(input.value.trim());
});


// মূল সার্চ লজিককে একটি ফাংশনের মধ্যে রাখা
function searchEmoji(emoji) {
    if(emojiDB[emoji]){
        //... (আপনার বর্তমান সফল লজিক)
        emojiDisplay.textContent = emoji;
        meaning.textContent = emojiDB[emoji].bangla;
        description.textContent = emojiDB[emoji].description;
        tip.textContent = emojiDB[emoji].tip;
        resultBox.style.display = "block";
    } else {
        //... (আপনার বর্তমান ব্যর্থ লজিক)
        emojiDisplay.textContent = "❓";
        meaning.textContent = "এই emoji ডাটাবেসে নেই।";
        description.textContent = "অনুগ্রহ করে শুধু একটি emoji দিন।";
        tip.textContent = "যেমন: 🥳, 📚, 🚀";
        resultBox.style.display = "block";
    }
}





