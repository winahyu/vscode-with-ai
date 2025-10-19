document.getElementById('mortgage-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const loanAmount = parseFloat(document.getElementById('loan-amount').value);
    const interestRate = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
    const loanTerm = parseFloat(document.getElementById('loan-term').value) * 12;

    const monthlyPayment = calculateMonthlyPayment(loanAmount, interestRate, loanTerm);
    const totalInterest = calculateTotalInterest(monthlyPayment, loanTerm, loanAmount);

    document.getElementById('monthly-payment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('total-interest').textContent = formatCurrency(totalInterest);
    document.getElementById('results').classList.remove('hidden');
});

function calculateMonthlyPayment(loanAmount, interestRate, loanTerm) {
    if (interestRate === 0) {
        return loanAmount / loanTerm;
    }
    return (loanAmount * interestRate) / (1 - Math.pow(1 + interestRate, -loanTerm));
}

function calculateTotalInterest(monthlyPayment, loanTerm, loanAmount) {
    return (monthlyPayment * loanTerm) - loanAmount;
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}