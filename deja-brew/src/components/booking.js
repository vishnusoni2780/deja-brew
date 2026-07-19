const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxyrDQWvxN_Afmfq0WbZzH6joOdVdUjci4kYP2la9VnNTWsu-QxVuYGNF_jLZzMH0fw/exec";


export const submitBooking = async (bookingData) => {
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // Change to "no-cors" if your Apps Script isn't configured for CORS
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingData),
    });

    return {
      success: true,
      message: "Booking submitted successfully.",
    };
  } catch (error) {
    console.error("Booking Error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
};