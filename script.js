const input = document.getElementById("generatedPassword");
const btn = document.getElementById("generatePasswordButton");
const passLen = document.getElementById("passwordLength");
let upperCase = true;
let lowerCase = true;
let isNumbers = true;
let isSymbols = true;
let password = "";
let randomPassWord = "";

let uppArr = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowArr = "abcdefghijklmnopqrstuvwxyz";
let numArr = "0123456789";
let symArr = "!@#$%^&*";
let all =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
let upLowNum = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
let upLowSym = "!@#$%^&*ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let upNumSym = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
let lowNumSym = "abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
let lowUp = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let upNum = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
let upSym = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*";
let lowNum = "abcdefghijklmnopqrstuvwxyz0123456789";
let lowSym = "abcdefghijklmnopqrstuvwxyz!@#$%^&*";
let numSym = "0123456789!@#$%^&*";

function checkedUpper() {
  upperCase = !upperCase;
}
function checkedLower() {
  lowerCase = !lowerCase;
}
function checkedNum() {
  isNumbers = !isNumbers;
}
function checkedSymbol() {
  isSymbols = !isSymbols;
}

function copied() {
  alert("Copied to clipboard");
}

passLen.addEventListener("input", () => {
  // Allow empty while typing
  if (passLen.value === "") return;

  let value = parseInt(passLen.value, 10);

  // Don't clamp until user has typed enough digits
  if (isNaN(value)) return;
  if (passLen.value.length < 2 && value < 4) return;

  // Now clamp final values
  if (value > 20) value = 20;
  if (value < 4) value = 4;

  passLen.value = value;
});

btn.addEventListener("click", () => {
  if (upperCase) {
    let a = Math.floor(Math.random() * uppArr.length);
    password += uppArr.charAt(a);
  }
  if (lowerCase) {
    let a = Math.floor(Math.random() * lowArr.length);
    password += lowArr.charAt(a);
  }
  if (isNumbers) {
    let a = Math.floor(Math.random() * numArr.length);
    password += numArr.charAt(a);
  }
  if (isSymbols) {
    let a = Math.floor(Math.random() * symArr.length);
    password += symArr.charAt(a);
  }
  if (upperCase && lowerCase && isNumbers && isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * all.length);
      password += all.charAt(a);
    }
  } else if (upperCase && lowerCase && isNumbers) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * upLowNum.length);
      password += upLowNum.charAt(a);
    }
  } else if (upperCase && lowerCase && isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * upLowSym.length);
      password += upLowSym.charAt(a);
    }
  } else if (upperCase && isNumbers && isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * upNumSym.length);
      password += upNumSym.charAt(a);
    }
  } else if (lowerCase && isNumbers && isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * lowNumSym.length);
      password += lowNumSym.charAt(a);
    }
  } else if (upperCase && lowerCase) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * lowUp.length);
      password += lowUp.charAt(a);
    }
  } else if (upperCase && isNumbers) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * upNum.length);
      password += upNum.charAt(a);
    }
  } else if (upperCase && isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * upSym.length);
      password += upSym.charAt(a);
    }
  } else if (lowerCase && isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * lowSym.length);
      password += lowSym.charAt(a);
    }
  } else if (lowerCase && isNumbers) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * lowNum.length);
      password += lowNum.charAt(a);
    }
  } else if (isNumbers && isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * numSym.length);
      password += numSym.charAt(a);
    }
  } else if (upperCase) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * uppArr.length);
      password += uppArr.charAt(a);
    }
  } else if (lowerCase) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * lowArr.length);
      password += lowArr.charAt(a);
    }
  } else if (isNumbers) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * numArr.length);
      password += numArr.charAt(a);
    }
  } else if (isSymbols) {
    while (password.length < passLen.value) {
      let a = Math.floor(Math.random() * symArr.length);
      password += symArr.charAt(a);
    }
  }
  //   console.log(password, password.length);
  randomPassWord = password;
  password = "";
  input.value = randomPassWord;
});

// if (upperCase) {
//     password += uppArr;
//   }
//   if (lowerCase) {
//     password += lowArr;
//   }
//   if (isNumbers) {
//     password += numArr;
//   }
//   if (isSymbols) {
//     password += symArr;
//   }

//   for (let i = 0; i < passLen.value; i++) {
//     randomPassWord += password.charAt(
//       Math.floor(Math.random() * password.length)
//     );
//   }

//   input.value = randomPassWord;
//   password = "";
//   randomPassWord = "";
