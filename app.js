// 2. Larger of Two Numbers
function largerNumber() {
  let a = +prompt("Enter first number:");
  let b = +prompt("Enter second number:");
  let result = "";

  if (a > b) {
    result = a + " is larger";
  }
  else if (b > a) {
    result = b + " is larger";
  }
  else {
    result = "Both numbers are EQUAL";
  }

  document.getElementById("result2").innerText = result;
}


function checknumber() {
    let num = +prompt("enter a number:");
    let result = "";

    if (num > 0){
        result = "positive number";
    }
     else if (num < 0){
        result ="negitive number";
     }

     else {
        result ="zero";
     }
     document.getElementById("result3").innerText =result;
}


function checkVowel() {
  let char = prompt("Enter a letter:");
  let result = "";

  if (!char) {
    result = "No input given!";
  } 
  else {
    char = char.toLowerCase();

    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
      result = "True (It is a vowel)";
    }
    else {
      result = "False (Not a vowel)";
    }
  }

  document.getElementById("result4").innerText = result;
}





function checkPassword() {
  let correctPassword = "12345";
  let userPassword = prompt("Enter your password:");
  let result = "";

  if (userPassword === "" || userPassword === null) {
    result = "Please enter your password";
  }
  else if (userPassword === correctPassword) {
    result = "Correct! The password matches";
  }
  else {
    result = "Incorrect password";
  }

  document.getElementById("result5").innerText = result;
}



function checkTime() {
  let time = +prompt("Enter time in 24-hour format (e.g. 1900):");
  let output = "";

  if (time >= 0 && time < 1200) {
    output = "Good Morning!";
  } 
  else if (time >= 1200 && time < 1700) {
    output = "Good Afternoon!";
  } 
  else if (time >= 1700 && time < 2100) {
    output = "Good Evening!";
  } 
  else if (time >= 2100 && time <= 2359) {
    output = "Good Night!";
  } 
  else {
    output = "Invalid time!";
  }

  document.getElementById("result7").innerText = output;
}





// A — City Check
function A() {
  var a = prompt("Enter your city name:");
  if (a === "karachi") {
      alert("Welcome to the city of lights");
  }
}


