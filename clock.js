function showTime() {
    const date = new Date(); // Get current date and time
    let h = date.getHours(); 
    let m = date.getMinutes();
    let s = date.getSeconds();

    // Add leading zeros if numbers are less than 10
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;

    // Format the time string
    const time = h + ":" + m + ":" + s;

    // Update the HTML element
    document.getElementById("clock").innerHTML = time;

    // Call the function again after 1 second (1000 milliseconds)
    setTimeout(showTime, 1000); 
}

// Call the function once when the page loads to display the initial time
showTime();