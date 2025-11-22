let currentType = "";

/* OPEN POPUP */
function openPopup(type) {
    currentType = type;

    document.getElementById("title").innerText = type.toUpperCase() + " BILL";
    document.getElementById("popupForm").style.display = "block";

    fillDate(); // auto-fill live date
}

/* CLOSE POPUP */
function closePopup() {
    document.getElementById("popupForm").style.display = "none";
    document.getElementById("formRows").innerHTML = "";
    document.getElementById("subTotalBlock").innerText = "Sub Total: 0";
}

/* ADD ROW */
function addRow() {
    const container = document.getElementById("formRows");
    const isSilver = currentType === "Silver";

    const row = document.createElement("div");
    row.classList.add("row-box");

    row.innerHTML = `
        <div class="form-field">
            <label>Weight (gm)</label>
            <input type="number" class="weight" oninput="calculate(this)">
        </div>

        <div class="form-field">
            <label>Rate</label>
            <input type="number" class="rate" oninput="calculate(this)">
        </div>

        <div class="form-field">
            <label>Amount</label>
            <input type="text" class="amount" readonly>
        </div>

        <div class="form-field">
            <label>${isSilver ? "Making Charges (₹)" : "Making %"}</label>
            <input type="number" class="making" oninput="calculate(this)">
        </div>

        <div class="form-field">
            <label>Total</label>
            <input type="text" class="total total-box" readonly>
        </div>

        <button class="delete-btn" onclick="deleteRow(this)">Delete</button>
    `;

    container.appendChild(row);
}

/* DELETE ROW */
function deleteRow(btn) {
    btn.parentElement.remove();
    updateSubTotal();
}

/* CALCULATE */
function calculate(input) {
    const row = input.parentElement.parentElement;

    const weight = parseFloat(row.querySelector(".weight").value || 0);
    const rate = parseFloat(row.querySelector(".rate").value || 0);
    const making = parseFloat(row.querySelector(".making").value || 0);

    const amountField = row.querySelector(".amount");
    const totalField = row.querySelector(".total");

    const amount = weight * rate;
    amountField.value = amount.toFixed(2);

    let total = 0;

    if (currentType === "Gold") {
        total = amount + (amount * making / 100);
    } else {
        total = amount + making;
    }

    totalField.value = total.toFixed(2);

    updateSubTotal();
}

/* UPDATE SUBTOTAL */
function updateSubTotal() {
    let sum = 0;

    document.querySelectorAll(".total").forEach(input => {
        sum += parseFloat(input.value || 0);
    });

    document.getElementById("subTotalBlock").innerText =
        "Sub Total: " + sum.toFixed(2);
}

/* PRINT / SAVE PDF */
function printBill() {
    window.print();
}

/* AUTO DATE */
function fillDate() {
    const today = new Date();

    const formatted =
        today.getDate().toString().padStart(2, "0") +
        "-" +
        (today.getMonth() + 1).toString().padStart(2, "0") +
        "-" +
        today.getFullYear();

    document.getElementById("billDate").value = formatted;
}
