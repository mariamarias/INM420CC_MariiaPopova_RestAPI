const API_KEY = "2ecd5aee-adfe-47cd-9137-a4bf1f80d881"; 
const searchBtn = document.querySelector("#searchBtn");
const wordInput = document.querySelector("#wordInput");
const result = document.querySelector("#result");

searchBtn.addEventListener("click", function() {
    const word = wordInput.value.trim();
    
    if (word === "") {
        result.innerText = "Please enter a word";
        return;
    }
    
    result.innerText = "Loading...";
    
    fetch(`https://www.dictionaryapi.com/api/v3/references/collegiate/json/${word}?key=${API_KEY}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            
            if (data.length === 0 || typeof data[0] === "string") {
                result.innerText = "Word not found";
            } else {
                const definition = data[0].shortdef[0];
                result.innerText = `${word}: ${definition}`;
            }
        })
        .catch(error => {
            result.innerText = "Error loading definition";
            console.log(error);
        });
});