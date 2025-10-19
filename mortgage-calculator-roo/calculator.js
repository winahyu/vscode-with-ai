document.getElementById('mortgage-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const loanAmount = parseFloat(document.getElementById('loan-amount').value);
    const interestRate = parseFloat(document.getElementById('interest-rate').value) / 100;
    const loanTerm = parseInt(document.getElementById('loan-term').value);

    // Basic validation
    if (loanAmount <= 0 || isNaN(loanAmount)) {
        alert('Please enter a valid loan amount greater than 0.');
        return;
    }
    if (interestRate < 0 || isNaN(interestRate)) {
        alert('Please enter a valid interest rate.');
        return;
    }
    if (loanTerm <= 0 || loanTerm > 50 || isNaN(loanTerm)) {
        alert('Please enter a valid loan term between 1 and 50 years.');
        return;
    }

    // Calculate monthly payment
    const monthlyInterestRate = interestRate / 12;
    const numberOfPayments = loanTerm * 12;

    let monthlyPayment;
    if (monthlyInterestRate === 0) {
        monthlyPayment = loanAmount / numberOfPayments;
    } else {
        monthlyPayment = loanAmount * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
                         (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    }

    // Calculate total interest
    const totalPaid = monthlyPayment * numberOfPayments;
    const totalInterest = totalPaid - loanAmount;

    // Display results
    document.getElementById('monthly-payment').textContent = '$' + monthlyPayment.toFixed(2);
    document.getElementById('total-interest').textContent = '$' + totalInterest.toFixed(2);
    document.getElementById('results').classList.remove('hidden');
});