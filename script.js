// ==========================================
// Loan Calculator
// Author: M Mubbashir Idrees
// ==========================================

// ==============================
// Select Elements
// ==============================
const loanAmountInput = document.getElementById("loanAmount");
const interestRateInput = document.getElementById("interestRate");
const loanTermInput = document.getElementById("loanTerm");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const monthlyPaymentEl = document.getElementById("monthlyPayment");
const totalPaymentEl = document.getElementById("totalPayment");
const totalInterestEl = document.getElementById("totalInterest");

const errorMessage = document.getElementById("errorMessage");

// ==============================
// Event Listeners
// ==============================
calculateBtn.addEventListener("click", calculateLoan);

resetBtn.addEventListener("click", resetCalculator);

// ==============================
// Calculate Loan
// ==============================
function calculateLoan() {

    // Clear previous error
    errorMessage.textContent = "";

    // Get Input Values
    const principal = parseFloat(loanAmountInput.value);
    const annualRate = parseFloat(interestRateInput.value);
    const years = parseFloat(loanTermInput.value);

    // Validation
    if (isNaN(principal) || principal <= 0) {
        showError("Please enter a valid loan amount.");
        resetResults();
        return;
    }

    if (isNaN(annualRate) || annualRate <= 0) {
        showError("Please enter a valid annual interest rate.");
        resetResults();
        return;
    }

    if (isNaN(years) || years <= 0) {
        showError("Please enter a valid loan term.");
        resetResults();
        return;
    }

    // ==============================
    // EMI Formula
    // ==============================
    const monthlyRate = annualRate / 100 / 12;
    const totalMonths = years * 12;

    const emi =
        (principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const totalPayment = emi * totalMonths;

    const totalInterest = totalPayment - principal;

    // Display Results
    monthlyPaymentEl.textContent = formatCurrency(emi);

    totalPaymentEl.textContent = formatCurrency(totalPayment);

    totalInterestEl.textContent = formatCurrency(totalInterest);

}

// ==============================
// Currency Formatter
// ==============================
function formatCurrency(value) {

    return "$" + value.toFixed(2);

}

// ==============================
// Error Handler
// ==============================
function showError(message) {

    errorMessage.textContent = message;

}

// ==============================
// Reset Results
// ==============================
function resetResults() {

    monthlyPaymentEl.textContent = "$0.00";

    totalPaymentEl.textContent = "$0.00";

    totalInterestEl.textContent = "$0.00";

}

// ==============================
// Reset Calculator
// ==============================
function resetCalculator() {

    loanAmountInput.value = "";

    interestRateInput.value = "";

    loanTermInput.value = "";

    errorMessage.textContent = "";

    resetResults();

}