function add(a, b) {
  // TODO: input validation missing (intentional, for review demo)
  return a + b;
}

function divide(a, b) {
  return a / b; // BUG: division by zero not handled (intentional, for review demo)
}

module.exports = { add, divide };
