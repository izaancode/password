var alphabets = "abcdefghijklmnopqrstuvwxyz";

var allChars = "abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

var specialChars = "!@#$%^&*()";

var passwordLength = 8;
var password = "";

password += alphabets[Math.floor(Math.random() * alphabets.length)];

password += specialChars[Math.floor(Math.random() * specialChars.length)];

for (var i = 2; i < passwordLength; i++) {
  password += allChars[Math.floor(Math.random() * allChars.length)];
}

document.write(password);
