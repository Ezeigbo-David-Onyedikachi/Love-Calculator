// 'use strict';

// // Targeting the HTML elements
// const body = document.querySelector('body');
// const firstSection = document.querySelector('.welcome');
// const heading = document.querySelector('h1');
// const startGameBtn = document.querySelector('.start-game-btn');
// const secondSection = document.querySelector('.love-calculator');
// const percentDisplay = document.querySelector('.percent-display');
// const inputName = document.querySelector('#playerName');
// const inputCrushName = document.querySelector('#crushName');
// const checkBtn = document.querySelector('.check-btn');
// const icon = document.querySelector('#wholeHeart');
// const brokenHeart = document.querySelector('#brokenHeart');
// const result = document.getElementById('result');
// const refreshBtn = document.querySelector('.refresh-btn');
// const arrowIcon = document.querySelector('.fa-arrow-left');

// //Arrow Icon to go back to first section
// arrowIcon.addEventListener('click', () => {
//   secondSection.classList.add('visibility');
//   firstSection.classList.remove('visibility');
// });

// //To track last checked names
// let lastCheckedNames = {
//   playerName: '',
//   crushName: '',
// };

// //For accessibility - start game button with Enter key
// document.addEventListener('keydown', event => {
//   if (event.key === 'Enter') {
//     startGameBtn.click();
//     event.preventDefault();
//   }
// });

// //First section disappears when start game button is clicked
// startGameBtn.addEventListener('click', function () {
//   firstSection.classList.add('visibility');
//   secondSection.classList.remove('visibility');
//   percentDisplay.textContent = ' ';
//   inputName.value = '';
//   inputCrushName.value = '';
//   icon.style.color = '';
//   brokenHeart.classList.add('visibility');
//   icon.classList.remove('visibility');
//   brokenHeart.classList.remove('shake');
//   result.textContent = '';
// });

// //Refresh Button when clicked
// refreshBtn.addEventListener('click', function () {
//   percentDisplay.textContent = ' ';
//   inputName.value = '';
//   inputCrushName.value = '';
//   icon.style.color = '';
//   brokenHeart.classList.add('visibility');
//   icon.classList.remove('visibility');
//   brokenHeart.classList.remove('shake');
//   result.value = '';

//   lastCheckedNames = {playerName: '', crushName: ''};
// });

// //Check Button
// checkBtn.addEventListener('click', () => {
//   const playerName = inputName.value.trim().toLowerCase();
//   const crushName = inputCrushName.value.trim().toLowerCase();
  
//   if (!inputName.value || !inputCrushName.value) {
//     alert('Please enter both names to calculate love percentage!');
//     percentDisplay.textContent = ' ';
//     return;
//   }

//   //Checking if the same names were entered previously
//   if (
//     playerName === lastCheckedNames.playerName &&
//     crushName === lastCheckedNames.crushName
//   ) {
//     alert(
//       'You have already checked the love percentage for these names. Please try different names.'
//     );
//     return;
//   }
//   //Updating the last checked names
//   lastCheckedNames.playerName = playerName;
//   lastCheckedNames.crushName = crushName;


//   //Creating random love percentage between 10 and 100
//   const random = Math.floor(Math.random() * (91)) + 10;
//   percentDisplay.textContent = `${random}%`;

//   if (random >= 70) {
//     icon.style.color = '#ff5656ff';
//     icon.classList.remove('visibility');
//     brokenHeart.classList.add('visibility');
//     result.value = `With this ${random}%, both of you are perfect match run along to the aisle!`;
//   } else if (random >= 50) {
//     icon.style.color = '#ee8b3aff';
//     icon.classList.remove('visibility');
//     brokenHeart.classList.add('visibility');
//     result.value = `With this ${random}%, You guys have feelings for each other but something is hindering its full expression you both to sit down and work it out or talk it out`;
//   } else {
//     brokenHeart.style.color = '#a10505ff';
//     brokenHeart.classList.remove('visibility');
//     icon.classList.add('visibility');
//     result.value = `With this ${random}%, it seems like the feelings are not strong enough. Maybe give it some time or focus on other aspects of your relationship.`;

//     // Trigger shake animation
//     brokenHeart.classList.add('shake');
//     setTimeout(() => {
//       brokenHeart.classList.remove('shake');
//     }, 500);
//   }
// });

// //Accessibility - Check and Refresh buttons with keyboard
// [inputName, inputCrushName].forEach(input => {
//   input.addEventListener('keydown', event => {
//     if (event.key === 'Enter') {
//       checkBtn.click();
//       event.preventDefault();
//     }
//     if (event.key === 'ctrl +r') {
//       refreshBtn.click();
//       event.preventDefault();
//     }
//   });
// });

'use strict';

// DOM Elements
      const welcomeSection = document.getElementById('welcomeSection');
      const calculatorSection = document.getElementById('calculatorSection');
      const startGameBtn = document.getElementById('startGameBtn');
      const backBtn = document.getElementById('backBtn');
      const refreshBtn = document.getElementById('refreshBtn');
      const checkBtn = document.getElementById('checkBtn');
      
      const inputName = document.getElementById('playerName');
      const inputCrushName = document.getElementById('crushName');
      const percentDisplay = document.getElementById('percentDisplay');
      const resultText = document.getElementById('result');
      const errorMsg = document.getElementById('errorMsg');
      
      const icon = document.getElementById('wholeHeart');
      const brokenHeart = document.getElementById('brokenHeart');

      // State
      let lastCheckedNames = {
        playerName: '',
        crushName: '',
      };

      // --- Navigation Functions ---

      function showCalculator() {
        welcomeSection.classList.add('hidden');
        calculatorSection.classList.remove('hidden');
        resetGame();
      }

      function showWelcome() {
        calculatorSection.classList.add('hidden');
        welcomeSection.classList.remove('hidden');
      }

      function resetGame() {
        inputName.value = '';
        inputCrushName.value = '';
        percentDisplay.textContent = '--%';
        resultText.value = ''; // FIXED: Using .value
        errorMsg.textContent = '';
        
        // Reset Visuals
        icon.style.color = '#ccc'; // Gray default
        icon.classList.remove('hidden');
        brokenHeart.classList.add('hidden');
        brokenHeart.classList.remove('shake');
        
        // Reset state
        lastCheckedNames = { playerName: '', crushName: '' };
      }

      // --- Event Listeners ---

      // Navigation
      startGameBtn.addEventListener('click', showCalculator);
      backBtn.addEventListener('click', showWelcome);
      refreshBtn.addEventListener('click', resetGame);

      // Keyboard Accessibility
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !welcomeSection.classList.contains('hidden')) {
          showCalculator();
        }
      });

      [inputName, inputCrushName].forEach(input => {
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            checkBtn.click();
            e.preventDefault();
          }
        });
        // Clear error when user starts typing
        input.addEventListener('input', () => {
          errorMsg.textContent = '';
        });
      });

      // --- Game Logic ---

      checkBtn.addEventListener('click', () => {
        const pName = inputName.value.trim().toLowerCase();
        const cName = inputCrushName.value.trim().toLowerCase();

        // 1. Validation
        if (!pName || !cName) {
          errorMsg.textContent = "Please enter both names!";
          return;
        }

        // 2. Check duplicates
        if (pName === lastCheckedNames.playerName && cName === lastCheckedNames.crushName) {
          errorMsg.textContent = "You just checked these two!";
          return;
        }

        // Update state
        lastCheckedNames.playerName = pName;
        lastCheckedNames.crushName = cName;
        errorMsg.textContent = ''; // Clear errors

        // 3. Logic
        // Generate random number (10 - 100)
        const random = Math.floor(Math.random() * 91) + 10;
        
        // Animation effect for numbers
        let current = 0;
        const timer = setInterval(() => {
          current += 5;
          if (current > random) current = random;
          percentDisplay.textContent = `${current}%`;
          if (current === random) clearInterval(timer);
        }, 20);

        // 4. Update UI based on score
        if (random >= 70) {
          // High Score
          icon.classList.remove('hidden');
          brokenHeart.classList.add('hidden');
          icon.style.color = '#ff4081'; // Hot Pink
          resultText.value = `Wow! ${random}%! You are a perfect match. Run to the aisle immediately!`;
        } 
        else if (random >= 50) {
          // Medium Score
          icon.classList.remove('hidden');
          brokenHeart.classList.add('hidden');
          icon.style.color = '#ff9800'; // Orange
          resultText.value = `Not bad! ${random}%. You have feelings, but need to talk things out to make it work.`;
        } 
        else {
          // Low Score
          icon.classList.add('hidden');
          brokenHeart.classList.remove('hidden');
          brokenHeart.style.color = '#d32f2f'; // Red
          resultText.value = `Oh no... ${random}%. The stars aren't aligning today. Maybe focus on yourself for a bit?`;
          
          // Shake animation
          brokenHeart.classList.remove('shake'); // Reset animation
          void brokenHeart.offsetWidth; // Trigger reflow
          brokenHeart.classList.add('shake');
        }
      });
