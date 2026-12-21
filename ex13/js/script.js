/**
 * EX13 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const digitElements = {
  hourTens: document.getElementById("hour-tens"),
  hourOnes: document.getElementById("hour-ones"),
  minuteTens: document.getElementById("minute-tens"),
  minuteOnes: document.getElementById("minute-ones"),
  secondTens: document.getElementById("second-tens"),
  secondOnes: document.getElementById("second-ones"),
};

const clockGreeting = document.getElementById("clock-greeting");

function getDigitImagePath(digit) {
  return `images/0${digit}.gif`;
}

function updateNumberPair(value, tensImg, onesImg) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;

  tensImg.src = getDigitImagePath(tens);
  tensImg.alt = `Số ${tens}`;

  onesImg.src = getDigitImagePath(ones);
  onesImg.alt = `Số ${ones}`;
}

function getGreetingByHour(hour) {
  if (hour >= 5 && hour < 12) {
    return "Chào buổi sáng";
  }
  if (hour >= 12 && hour < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  updateNumberPair(hours, digitElements.hourTens, digitElements.hourOnes);
  updateNumberPair(minutes, digitElements.minuteTens, digitElements.minuteOnes);
  updateNumberPair(seconds, digitElements.secondTens, digitElements.secondOnes);

  clockGreeting.textContent = getGreetingByHour(hours);
}

updateClock();
setInterval(updateClock, 1000);
