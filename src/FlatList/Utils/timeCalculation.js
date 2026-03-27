// utils/timeCalculation.js
// Function to convert 12-hour time string to Date object
const convertToDate = (timeString, date) => {
    const [time, modifier] = timeString.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    
    // Adjust hours for AM/PM
    if (modifier === 'PM' && hours !== 12) {
      hours += 12;
    } else if (modifier === 'AM' && hours === 12) {
      hours = 0;
    }
  
    // Create a new Date object based on the provided date and time
    const newDate = new Date(date);
    newDate.setHours(hours, minutes, 0, 0);
    return newDate;
  };
  
  // Function to calculate estimated time difference
  export const calculateEstimatedTime = (startTime, endTime, date) => {
    const startDate = convertToDate(startTime, date);
    const endDate = convertToDate(endTime, date);
  
    const diffInMilliseconds = endDate - startDate;
  
    // Convert milliseconds to hours and minutes
    const hours = Math.floor(diffInMilliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((diffInMilliseconds % (1000 * 60 * 60)) / (1000 * 60));
  
    return `${hours} Hour ${minutes} Min`;
  };