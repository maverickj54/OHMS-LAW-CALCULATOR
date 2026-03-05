function calculate() {
    // 1. Get the values from the input boxes
    const v = document.getElementById('voltage').value;
    const r = document.getElementById('resistance').value;
    const resultDisplay = document.getElementById('result-area');

    // 2. Logic Check: Ensure fields aren't empty or zero
    if (v === "" || r === "") {
        resultDisplay.innerHTML = "Please enter both values!";
        return;
    }
    
    if (r == 0) {
        resultDisplay.innerHTML = "Resistance cannot be zero!";
        return;
    }

    // 3. The Math
    const current = v / r;

    // 4. Show the result
    resultDisplay.innerHTML = `Current (I) = ${current.toFixed(2)} Amperes`;
}