
//////////////////Q1////////
// const d = new Date();
// console.log(d)

////////////Q2//////////////

// const d = new Date();
//  month = d.getMonth();
//  console.log( d,month )

//////////Q3/////////////
// const today = new Date();
// console.log(today)
////////////Q4/////////
               
// const today = new Date().getDay(); // 0 = Sunday, 6 = Saturday
// console.log(today);

// if (today === 0 || today === 6) {
//   console.log("It’s Fun day");
// } else {
//   console.log("It's a regular weekday");
// }
//////////////Q5////////////
// const today = new Date();
// const date = today.getDate(); 

// console.log(today);

// if (date < 16) {
//   console.log("First fifteen days of the month");
// } else {
//   console.log("Last days of the month");
// }
///////////Q6//////////
// myDate = new Date();
// minutesSinceEpoch = Math.floor(myDate.getTime() / 60000); 

// console.log("Minutes since Jan 1, 1970:", minutesSinceEpoch);

/////////Q7///////////////
// const now = new Date();
// const hour = now.getHours(); // returns 0–23

// if (hour < 12) {
//   console.log("It's AM");
// } else {
//   console.log("It's PM");
// }
////////Q8///////////////
// let laterDate = new Date(2020, 11, 31); 
// console.log("Later Date:", laterDate);
////////////Q9////////////
// const ramadanStart = new Date("2015-06-18T00:00:00");

//     // Step 2: Current date
//     const today = new Date();

//     // Step 3: Time difference in milliseconds
//     const timeDiff = today - ramadanStart;

//      Convert to days (1000 ms * 60 sec * 60 min * 24 hr)
//     const daysPassed = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

//     console.log the result
//     console.log(`${daysPassed} days have passed since 1st Ramadan (June 18, 2015).`);
//////////////////Q10//////////

    // Reference date: Jan 1, 1970 (Unix epoch)
//     const referenceDate = new Date("1970-01-01T00:00:00Z");
// console.log(referenceDate)
//     // Target date: Jan 1, 2015
//     const startOf2015 = new Date("2015-01-01T00:00:00Z");
// console.log(startOf2015)
//     // Difference in milliseconds
//     const differenceInMs = startOf2015 - referenceDate;
// console.log(differenceInMs)
//     // Convert milliseconds to seconds
//     const secondsElapsed = differenceInMs / 1000;
// console.log(secondsElapsed)
/////////////Q11/////////////////   
// const currentDate = new Date();
// console.log(currentDate)
    
//     const currentHour = currentDate.getHours();
//     console.log(currentHour)
    
//     currentDate .setHours(currentHour + 1);
// console.log(setHours )
/////////////////////Q12///////////////
// Create a new Date object for today
// let today = new Date();

// // Subtract 100 years from the current year
// today.setFullYear(today.getFullYear() - 100);

// // Show the updated date in an alert box
// console.log("The date 100 years ago was: " + today.toDateString());
////////////////Q13////////////

// // Ask the user for their age
// let age = prompt("Please enter your age:");

// // Convert the input to a number
// age = parseInt(age);

// // Get the current year
// let currentYear = new Date().getFullYear(200);

// // Calculate the birth year
// let birthYear = currentYear + age;

// console.log("Your birth year is: " + birthYear);
/////Q14////////////
// function generateElectricBill() {
  
//   const customerName = prompt("Enter Customer Name:");
//   const currentMonth = new Date().toLocaleString('default', { month: 'long' });
//   const units = parseFloat(prompt("Enter Number of Units consumed:"));
//   const chargesPerUnit = parseFloat(prompt("Enter Charges per Unit (PKR):"));
//   const lateSurcharge = 350;
//   if (!customerName || isNaN(units) || isNaN(chargesPerUnit)) {
//     console.log("Invalid input! Please enter all fields correctly.");
//     return;
//   }
//   const netAmount = +(units * chargesPerUnit).toFixed(2);
//   const grossAmount = +(netAmount + lateSurcharge).toFixed(2);
//   console.log("===== K-Electric Bill =====");
//   console.log("Customer Name:", customerName);
//   console.log("Current Month:", currentMonth);
//   console.log("Number of Units:", units);
//   console.log("Charges per Unit: PKR", chargesPerUnit.toFixed(2));
//   console.log("Net Amount Payable (within Due Date): PKR", netAmount.toFixed(2));
//   console.log("Late Payment Surcharge: PKR", lateSurcharge.toFixed(2));
//   console.log("Gross Amount Payable (after Due Date): PKR", grossAmount.toFixed(2));
// }
// generateElectricBill();
