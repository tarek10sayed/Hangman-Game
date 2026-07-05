// Alphabets
let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let LettersArr = letters.split("");

let LettersDiv = document.querySelector(".letters");

// Generate Letters

function GenerateAlphabets() {
  LettersArr.forEach((letter) => {
    let Input = document.createElement("button");
    Input.textContent = letter;
    Input.className = "letter-box";
    LettersDiv.appendChild(Input);
  });
}

GenerateAlphabets();

// Get The Spans Of The Letters-guess

// Object Of The Word + Categories

let words = {
  sport: [
    "Football",
    "Basketball",
    "Tennis",
    "Marathon",
    "Vollyball",
    "Handball",
  ],
  persons: [
    "Leo Messi",
    "Cristiano Ronaldo",
    "Neymar",
    "Cleobatra",
    "Nobel",
    "Ahmed Zewiel",
    "Albert Einstein",
    "Alexander",
  ],
  friuts: [
    "Apple",
    "Orange",
    "Watermelon",
    "Banana",
    "Cherry",
    "Blueberry",
    "Strawberry",
    "Mango",
    "Peach",
    "Guave",
  ],
  vegetables: ["Tomato", "Carrot", "Potato"],
  Contries: [
    "Egypt",
    "Argentina",
    "Syria",
    "Palestaine",
    "Saudia",
    "Qatar",
    "Bahren",
    "England",
    "United Kingdom",
    "America",
    "Germany",
    "France",
    "Brazil",
    "Yamen",
  ],
  Things: [
    "Ball",
    "Computer",
    "Shoes",
    "Table",
    "Sofa",
    "Carpet",
    "Bed",
    "Scissors",
    "Lamp",
    "Bottle",
  ],
};

// The Categories

let Categories = Object.keys(words);
let RandomIndex = Math.floor(Math.random() * Categories.length);
let ChoosenCategory = Categories[RandomIndex];
let CategotryPlace = document.querySelector(".category span");

CategotryPlace.textContent = ChoosenCategory;

// The Word
let CategoryValues = words[ChoosenCategory];
let WordIndex = Math.floor(Math.random() * CategoryValues.length);
let TheWord = CategoryValues[WordIndex];

// => The Word Inputs

let ArrayFromWord = Array.from(TheWord);

// Inputs Place
let FieldsPlace = document.querySelector(".letters-guess");

ArrayFromWord.forEach((letter) => {
  let Field = document.createElement("span");
  // if Letter is Space
  if (letter == " ") {
    Field.className = "with-space";
  }
  FieldsPlace.appendChild(Field);
});

// ==> [Game Logic]

// Get Letter Box
let letter_box = document.querySelectorAll(".letters .letter-box");

// Set Fails
let fails = 0;

// Get The Draw
let TheDraw = document.querySelector(".the-draw");

//==> Get The Draw Parts
let Stand = document.querySelector(".the-draw .the-stand");
let Hang = document.querySelector(".the-draw .the-hang");
let Rope = document.querySelector(".the-draw .the-rope");
let Head = document.querySelector(".the-draw .the-man .head");
let body = document.querySelector(".the-draw .the-man .body");
let hands = document.querySelector(".the-draw .the-man .hands");
let legs = document.querySelector(".the-draw .the-man .legs");

letter_box.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // Set The Status
    let TheStatus = false;

    // Get The Clicked Element + Letter
    let ClickedElement = e.target;
    let ClickedLetter = btn.textContent.toLowerCase();

    // Add Class To Clicked Element
    ClickedElement.classList.add("Clicked");

    // Get The Choosen Word
    let TheChoosenWord = Array.from(TheWord.toLowerCase());

    // Get The Span Fields
    let mySpans = document.querySelectorAll(".letters-guess span");
    TheChoosenWord.forEach((letter, index) => {
      if (ClickedLetter == letter) {
        mySpans[index].textContent = ClickedLetter.toUpperCase();
        mySpans[index].classList.add("correct");
        TheStatus = true;
        let correctSpans = document.querySelectorAll(
          ".letters-guess span.correct",
        );
        if ((ArrayFromWord.includes(" "))) {
          if (correctSpans.length + 1 == ArrayFromWord.length) {
            // Stop The inputs
            LettersDiv.classList.add("finished");

            // Setting Up Winning Popup

            let popup = document.createElement("div");
            popup.classList.add("popup");
            popup.classList.add("winner");

            let subP = document.createElement("p");
            subP.innerHTML = `The Word Was <span> ${TheWord}</span>`;

            // Setting The Level
            let level = document.createElement("aside");
            if (fails == 0) {
              level.innerHTML = `With No Fails`;
            } else if (fails == 1) {
              level.innerHTML = `With One Fail`;
            } else if (fails > 1) {
              level.innerHTML = `With ${fails} Fails`;
            }
            popup.textContent = `You Won`;
            popup.appendChild(level);
            popup.appendChild(subP);

            document.body.appendChild(popup);
            let Winner = document.getElementById("winner");
            Winner.play();
          }
        } else {
          if (correctSpans.length == ArrayFromWord.length) {
            // Stop The inputs
            LettersDiv.classList.add("finished");

            // Add Sound
            let Winner = document.getElementById("winner");
            console.log(Winner);
            Winner.play();
            // Setting Up Winning Popup

            let popup = document.createElement("div");
            popup.classList.add("popup");
            popup.classList.add("winner");

            let subP = document.createElement("p");
            subP.innerHTML = `The Word Was <span> ${TheWord}</span>`;

            // Setting The Level
            let level = document.createElement("aside");
            if (fails == 0) {
              level.innerHTML = `With No Fails`;
            } else if (fails == 1) {
              level.innerHTML = `With One Fail`;
            } else if (fails > 1) {
              level.innerHTML = `With ${fails} Fails`;
            }
            popup.textContent = `You Won`;
            popup.appendChild(level);
            popup.appendChild(subP);

            document.body.appendChild(popup);
          }
        }
      }
    });

    //==> Out Side The Loop
    // If The Chosen Letter Is Wrong

    if (TheStatus != true) {
      fails++;
      if (fails == 1) {
        Stand.style.display = "block";
      } else if (fails == 2) {
        Hang.style.display = "block";
      } else if (fails == 3) {
        Rope.style.display = "block";
      } else if (fails == 4) {
        Head.style.display = "block";
      } else if (fails == 5) {
        body.style.display = "block";
      } else if (fails == 6) {
        hands.style.display = "block";
      } else if (fails == 7) {
        legs.style.display = "block";
        LettersDiv.classList.add("finished");
        // Setting Up Losing Popup

        let popup = document.createElement("div");
        popup.classList.add("popup");
        popup.classList.add("loser");

        let subP = document.createElement("p");
        subP.innerHTML = `The Word Was <span> ${TheWord}</span>`;

        popup.textContent = `Game Over`;
        popup.appendChild(subP);

        document.body.appendChild(popup);

        // Setting Losing Sound
        document.querySelector("#loser").play();
      }

      // Play Wrong Letter Sound
      let WrongLetterSound = document.getElementById("wrong");
      WrongLetterSound.currentTime = 0;
      WrongLetterSound.play();
    } else {
      // Play Correct Letter Sound
      let CorrectLetterSound = document.getElementById("success");
      CorrectLetterSound.currentTime = 0;
      CorrectLetterSound.play();
    }
  });
});
