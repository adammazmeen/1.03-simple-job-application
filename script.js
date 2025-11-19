function checkEligibility() {
  const age = parseFloat(prompt('What is your age?'));
  const progLanguage = prompt('What programming language do you know?');

  if (age >= 18 && progLanguage.toLowerCase() === 'javascript') {
    alert("You're eligible to apply!\nWelcome JavaScript Developer!");
  } else if (age < 18) {
    alert('You must be at least 18.');
  } else {
    alert('We are only hiring JavaScript developers at the moment.')
  }
}