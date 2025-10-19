import { calculateMonthlyPayment, calculateTotalInterest } from '../js/calculator';

describe('Mortgage Calculator', () => {
    test('calculates monthly payment correctly', () => {
        const loanAmount = 200000;
        const annualInterestRate = 5;
        const loanTerm = 30;

        const expectedMonthlyPayment = 1073.64; // Expected value based on the formula
        const monthlyPayment = calculateMonthlyPayment(loanAmount, annualInterestRate, loanTerm);

        expect(monthlyPayment).toBeCloseTo(expectedMonthlyPayment, 2);
    });

    test('calculates total interest correctly', () => {
        const loanAmount = 200000;
        const annualInterestRate = 5;
        const loanTerm = 30;

        const expectedTotalInterest = 186,511.57; // Expected value based on the formula
        const totalInterest = calculateTotalInterest(loanAmount, annualInterestRate, loanTerm);

        expect(totalInterest).toBeCloseTo(expectedTotalInterest, 2);
    });
});