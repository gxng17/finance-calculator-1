function calculate() {

    const amount =
        parseFloat(document.getElementById("amount").value) || 0;

    const years =
        parseFloat(document.getElementById("years").value) || 0;

    const monthsInput =
        parseFloat(document.getElementById("months").value) || 0;

    const rate =
        parseFloat(document.getElementById("rate").value) || 0;

    const totalMonths = years * 12 + monthsInput;

    if(totalMonths <= 0){
        alert("Enter a valid term.");
        return;
    }

    const monthlyRate = rate / 100 / 12;

    let monthlyPayment;

    if(monthlyRate === 0){

        monthlyPayment = amount / totalMonths;

    }else{

        monthlyPayment =
            amount *
            (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const totalPaid = monthlyPayment * totalMonths;
    const totalInterest = totalPaid - amount;
    const monthlyInterest = totalInterest / totalMonths;

    document.getElementById("monthlyPayment").innerText =
        "$" + monthlyPayment.toFixed(2);

    document.getElementById("monthlyInterest").innerText =
        "$" + monthlyInterest.toFixed(2);

    document.getElementById("totalInterest").innerText =
        "$" + totalInterest.toFixed(2);

    document.getElementById("totalPaid").innerText =
        "$" + totalPaid.toFixed(2);
}

calculate();