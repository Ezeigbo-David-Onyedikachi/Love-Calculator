'use strict';

// Targeting the HTML elements
const body = document.querySelector('body');
const firstSection = document.querySelector('.welcome');
const heading = document.querySelector('h1');
const startGameBtn = document.querySelector('.start-game-btn');
const secondSection = document.querySelector('.love-calculator');
const percentDisplay = document.querySelector('.percent-display');
const inputName = document.querySelector('#playerName');
const inputCrushName = document.querySelector('#crushName');
const checkBtn = document.querySelector('.check-btn');
const icon = document.querySelector('#wholeHeart');
const brokenHeart = document.querySelector('#brokenHeart');
const result = document.getElementById('result');
const refreshBtn = document.querySelector('.refresh-btn');
const arrowIcon = document.querySelector('.fa-arrow-left');

//Arrow Icon to go back to first section
arrowIcon.addEventListener('click', () => {
  secondSection.classList.add('visibility');
  firstSection.classList.remove('visibility');
});

//To track last checked names
let lastCheckedNames = {
  playerName: '',
  crushName: '',
};

//For accessibility - start game button with Enter key
document.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    startGameBtn.click();
    event.preventDefault();
  }
});

//First section disappears when start game button is clicked
startGameBtn.addEventListener('click', function () {
  firstSection.classList.add('visibility');
  secondSection.classList.remove('visibility');
  percentDisplay.textContent = ' ';
  inputName.value = '';
  inputCrushName.value = '';
  icon.style.color = '';
  brokenHeart.classList.add('visibility');
  icon.classList.remove('visibility');
  brokenHeart.classList.remove('shake');
  result.textContent = '';
});

//Refresh Button when clicked
refreshBtn.addEventListener('click', function () {
  percentDisplay.textContent = ' ';
  inputName.value = '';
  inputCrushName.value = '';
  icon.style.color = '';
  brokenHeart.classList.add('visibility');
  icon.classList.remove('visibility');
  brokenHeart.classList.remove('shake');
  result.textContent = '';
});

//Check Button
checkBtn.addEventListener('click', () => {
  const playerName = inputName.value.trim().toLowerCase();
  const crushName = inputCrushName.value.trim().toLowerCase();

  if (
    playerName === lastCheckedNames.playerName &&
    crushName === lastCheckedNames.crushName
  ) {
    alert(
      'You have already checked the love percentage for these names. Please try different names.'
    );
    return;
  }
  //Updating the last checked names
  lastCheckedNames.playerName = playerName;
  lastCheckedNames.crushName = crushName;

  if (!inputName.value || !inputCrushName.value) {
    alert('Please enter both names to calculate love percentage!');
    percentDisplay.textContent = ' ';
    return;
  }

  //Creating random love percentage between 10 and 100
  const random = Math.floor(Math.random() * (91)) + 10;
  percentDisplay.textContent = `${random}%`;

  if (random >= 70) {
    icon.style.color = '#ff5656ff';
    icon.classList.remove('visibility');
    brokenHeart.classList.add('visibility');
    result.textContent = `With this ${random}%, both of you are perfect match run along to the aisle!`;
  } else if (random >= 50) {
    icon.style.color = '#ee8b3aff';
    icon.classList.remove('visibility');
    brokenHeart.classList.add('visibility');
    result.textContent = `With this ${random}%, You guys have feelings for each other but something is hindering its full expression you both to sit down and work it out or talk it out`;
  } else {
    brokenHeart.style.color = '#a10505ff';
    brokenHeart.classList.remove('visibility');
    icon.classList.add('visibility');
    result.textContent = `With this ${random}%, it seems like the feelings are not strong enough. Maybe give it some time or focus on other aspects of your relationship.`;

    // Trigger shake animation
    brokenHeart.classList.add('shake');
    setTimeout(() => {
      brokenHeart.classList.remove('shake');
    }, 500);
  }
});

//Accessibility - Check and Refresh buttons with keyboard
[inputName, inputCrushName].forEach(input => {
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      checkBtn.click();
      event.preventDefault();
    }
    if (event.key === 'ctrl +r') {
      refreshBtn.click();
      event.preventDefault();
    }
  });
});
