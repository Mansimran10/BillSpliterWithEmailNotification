// Initialize EmailJS (Already added in <head>)
emailjs.init("a-pgpYvv_DK69wlZt"); // Replace with your actual public key








// hjdshcsivhsdkcjdsvc

const billInput = document.getElementById('bill-input');
const tipButtons = document.querySelectorAll('.tip-percent-btn');
const customTipInput = document.getElementById('custom-tip-input');
const peopleInput = document.getElementById('people-input');
const tipAmountDisplay = document.getElementById('tip-amount-display');
const totalAmountDisplay = document.getElementById('total-amount-display');
const resetButton = document.getElementById('reset-button');
const emailInput = document.getElementById('email');
const sendEmailsBtn = document.getElementById('send-emails-button');

let emails = [];
billInput.addEventListener('input', function(event){
    const currentBillValue = event.target.value; // Or billInput.value
    calculateTip();
});


tipButtons.forEach(function(button){
        button.addEventListener('click',function(event){
            const clickedButton=event.target;
            const tipPercentage=clickedButton.value;
            tipButtons.forEach(function(btn){
                btn.classList.remove('active');
            });
            clickedButton.classList.add('active');
            customTipInput.value=' ';


            if (tipPercentage) {
                console.log('Selected Tip Percentage value:', tipPercentage + '%');
            } else {
                console.warn('Clicked button is missing the value attribute!');
            }
            calculateTip();
        });
});


customTipInput.addEventListener('input',function(event){
    const customTipValue =event.target.value;
    tipButtons.forEach(function(btn){
        btn.classList.remove('active');
    });
    calculateTip();
});


peopleInput.addEventListener('input',function(event){
    const num=event.target.value;
    calculateTip();
});


/*Core logic*/
function calculateTip() {
    const billValueStr = billInput.value
    const peopleValueStr = peopleInput.value;

    const customTipValueStr = customTipInput.value;
    let selectedButtonTipStr = null; 
    const activeButton = document.querySelector('.tip-percent-btn.active'); // Find the button with the 'active' class

    if (activeButton) {
        selectedButtonTipStr = activeButton.value;
    }

    const billAmount = parseFloat(billValueStr);
    const numberOfPeople = parseFloat(peopleValueStr); // Note: Will need validation later (e.g., ensure integer > 0)
    const customTipPercent = parseFloat(customTipValueStr);
    const isCustomTipInputValid = customTipValueStr === '' || (!isNaN(customTipPercent) && customTipPercent >= 0);

    //Validation
    const isBillValid = !isNaN(billAmount) && billAmount >= 0;
    let isTipValid = false;
    const isPeopleValid = !isNaN(numberOfPeople) && numberOfPeople > 0 && Number.isInteger(numberOfPeople);

    // Convert selected button tip only if a button is actually active (selectedButtonTipStr is not null)
    const selectedButtonTipPercent = selectedButtonTipStr ? parseFloat(selectedButtonTipStr) : null;

    let actualTipPercent = 0;
    // Check if the custom tip input has a valid, non-negative number.
    // isNaN() checks if a value is "Not a Number". !isNaN() means it IS a number.
    if (!isNaN(customTipPercent) && customTipPercent >= 0) {
        actualTipPercent = customTipPercent;
    }
    else if (selectedButtonTipPercent !== null && !isNaN(selectedButtonTipPercent) && selectedButtonTipPercent >= 0) {
        actualTipPercent = selectedButtonTipPercent;

    }
    else {
         console.log("Using Default Tip Percentage: 0");
    }
    isTipValid=!isNaN(actualTipPercent) && actualTipPercent >= 0;//validating actual tip

    let totalTipAmount = 0; // Default to 0
    if (isBillValid&&isTipValid) {
        // Only calculate if billAmount is a valid, non-negative number
        totalTipAmount = billAmount * (actualTipPercent / 100);
    }

    // Calculate the total bill amount (bill + tip).
    let totalBillAmount=0;
    if(isBillValid){
    totalBillAmount = billAmount + totalTipAmount;
    }

    // Calculate the tip amount per person.
    let tipAmountPerPerson = 0;
    if (isBillValid&&isTipValid&&isPeopleValid) {
        tipAmountPerPerson = totalTipAmount / numberOfPeople;
    } else {
        tipAmountPerPerson = 0;
    }

    console.log("Calculated - Tip Amount Per Person:", tipAmountPerPerson, `(Type: ${typeof tipAmountPerPerson})`);

    // Calculate the total amount per person.
    let totalAmountPerPerson = 0;
    if (isBillValid&&isTipValid&&isPeopleValid) {
        totalAmountPerPerson = totalBillAmount / numberOfPeople;
    } else {
        totalAmountPerPerson=0;
    }



    // Formatting the output to 2 decimal places
    const formatTip= tipAmountPerPerson.toFixed(2);
    const formatTotal=totalAmountPerPerson.toFixed(2);

    const DollerformatTip=`$${formatTip}`;
    const DollerformatTotal=`$${formatTotal}`;

    //Displaying output
    tipAmountDisplay.innerText=DollerformatTip;
    totalAmountDisplay.innerText=DollerformatTotal;

    if (billInput) {
        billInput.classList.toggle('error', !isBillValid);
        // Example for parent styling: billInputGroup?.classList.toggle('error-active', !isBillValid);
    }

    if (peopleInput) {
        peopleInput.classList.toggle('error', !isPeopleValid);
        // Example for parent styling: peopleInputGroup?.classList.toggle('error-active', !isPeopleValid);
    }

    if (customTipInput) {
        // Style the custom tip input specifically based on its own content validity
        customTipInput.classList.toggle('error', !isCustomTipInputValid);
        // Example for parent styling: customTipInputGroup?.classList.toggle('error-active', !isCustomTipInputValid);
    }


   
}


resetButton.addEventListener('click',function(event){
resetCalculator();



});


emailInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const email = emailInput.value.trim();
        const maxpeople=parseInt(peopleInput.value);
        if (!email){
            return;
        }
        if(emails.length>=maxpeople){
            alert("Email cannot added!Limit Exceeds");
            return;
        }
        emails.push(email);
        emailInput.value = '';
    }
});

sendEmailsBtn.addEventListener('click', () => {
    const tip = tipAmountDisplay.textContent;
    const total = totalAmountDisplay.textContent;

    if (emails.length === 0) {
        alert("Please add at least one email address.");
        return;
    }

    emails.forEach(email => {
        const templateParams = {
            to_email: email,
            tip_amount: tip,
            total_amount: total
        };

        emailjs.send('service_x67rdpp', 'template_j8e2s0t', templateParams)
            .then(() => {
                alert(`Email sent to ${email} ✅`);
            })
            .catch((error) => {
                alert(`Failed to send email to ${email}: ${error.text}`);
            });
    });

    emails = [];
});


function resetCalculator(){
    if(billInput){
    billInput.value=' ';
    }

    if(customTipInput){
    customTipInput.value=' ';
    }

    if(peopleInput){
    peopleInput.value=' ';
    }

    tipButtons.forEach(function(button){
        button.classList.remove('active');
    });

    if (tipAmountDisplay) {
        tipAmountDisplay.textContent = '$0.00';
    }

    if (totalAmountDisplay) {
        totalAmountDisplay.textContent = '$0.00';
    }

    if (billInput) {
        billInput.classList.remove('error');
    }
    if (customTipInput) {
        customTipInput.classList.remove('error');
    }
    if (peopleInput) {
        peopleInput.classList.remove('error');
    }
    emails = [];


}

