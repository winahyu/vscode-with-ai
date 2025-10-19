function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

function validateInput(value) {
    return !isNaN(value) && value > 0;
}

function calculateMonthlyPayment(loanAmount, interestRate, loanTerm) {
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    const monthlyPayment = (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -numberOfPayments));
    return isFinite(monthlyPayment) ? monthlyPayment : 0;
}

function calculateTotalInterest(monthlyPayment, loanTerm, loanAmount) {
    const totalPayments = monthlyPayment * loanTerm * 12;
    return totalPayments - loanAmount;
}

export { formatCurrency, validateInput, calculateMonthlyPayment, calculateTotalInterest };