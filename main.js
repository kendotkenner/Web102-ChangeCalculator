const amountDueInput = document.getElementById("amount-due");
const amountReceivedInput = document.getElementById("amount-received");

const calculateButton = document.getElementById("calculate-change");

const dollarsOutput = document.getElementById("dollars-output");
const quartersOutput = document.getElementById("quarters-output");
const dimesOutput = document.getElementById("dimes-output");
const nickelsOutput = document.getElementById("nickels-output");
const penniesOutput = document.getElementById("pennies-output");
const totalChangeOutput = document.getElementById("total-change-output");

calculateButton.addEventListener("click", function() {
    const due = Number(amountDueInput.value);
    const received = Number(amountReceivedInput.value);

    let changeCents = Math.round((received - due) * 100);
    totalChangeOutput.textContent = (Math.round((received - due) * 100) / 100).toFixed(2);

    const dollars = Math.floor(changeCents / 100);
    changeCents = changeCents % 100;

    const quarters = Math.floor(changeCents / 25);
    changeCents = changeCents % 25;

    const dimes = Math.floor(changeCents / 10);
    changeCents = changeCents % 10;

    const nickels = Math.floor(changeCents / 5);
    changeCents = changeCents % 5;

    const pennies = changeCents;

    dollarsOutput.textContent = dollars;
    quartersOutput.textContent = quarters;
    dimesOutput.textContent = dimes;
    nickelsOutput.textContent = nickels;
    penniesOutput.textContent = pennies;
});