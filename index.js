// Import necessary modules
const express = require('express');

// Initialize the Express application
const app = express();

// Use the express.json() middleware to parse JSON request bodies
app.use(express.json());

// Define the port for the server to listen on.
// Use the environment variable PORT for hosting platforms, or 3000 for local development.
const PORT = process.env.PORT || 3000;

// Hardcoded user details as per the problem statement
const userDetails = {
    user_id: "ritesh_pradhan_30122003",
    email: "ritesh.pradhan2022@vitstudent.ac.in",
    roll_number: "22BAI1055"
};

/**
 * POST /bfhl
 * This endpoint processes an array of data and categorizes its elements.
 */
app.post('/bfhl', (req, res) => {
    try {
        // Step 1: Validate the incoming request body
        const { data } = req.body;
        if (!data || !Array.isArray(data)) {
            // If data is missing or not an array, return a 400 Bad Request error
            return res.status(400).json({
                is_success: false,
                user_id: userDetails.user_id,
                error: "Invalid request body. 'data' must be an array."
            });
        }

        // Step 2: Initialize arrays and variables for processing
        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let allAlphabeticChars = '';

        // Step 3: Iterate over the input data array to process each item
        data.forEach(item => {
            const strItem = String(item); // Ensure item is a string for consistent processing

            if (!isNaN(parseFloat(strItem)) && isFinite(strItem)) {
                // Item is a number
                const num = parseFloat(strItem);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(strItem);
                } else {
                    odd_numbers.push(strItem);
                }
            } else if (/^[a-zA-Z]+$/.test(strItem)) {
                // Item is purely alphabetic
                alphabets.push(strItem.toUpperCase());
                allAlphabeticChars += strItem;
            } else {
                // Item is a special character or alphanumeric
                special_characters.push(strItem);
            }
        });
        
        // Step 4: Process the concatenated alphabetic string for 'concat_string'
        const reversedAlphabets = allAlphabeticChars.split('').reverse().join('');
        let concat_string = '';
        for (let i = 0; i < reversedAlphabets.length; i++) {
            if (i % 2 === 0) {
                // Even index (0, 2, 4...) -> Uppercase
                concat_string += reversedAlphabets[i].toUpperCase();
            } else {
                // Odd index (1, 3, 5...) -> Lowercase
                concat_string += reversedAlphabets[i].toLowerCase();
            }
        }


        // Step 5: Construct the successful response object
        const response = {
            is_success: true,
            user_id: userDetails.user_id,
            email: userDetails.email,
            roll_number: userDetails.roll_number,
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: String(sum), // Return sum as a string
            concat_string
        };

        // Step 6: Send the successful response with a 200 OK status
        return res.status(200).json(response);

    } catch (error) {
        // Graceful exception handling for any unexpected errors
        console.error("An unexpected error occurred:", error);
        return res.status(500).json({
            is_success: false,
            user_id: userDetails.user_id,
            error: "An internal server error occurred."
        });
    }
});

/**
 * GET /
 * A simple root endpoint to confirm the API is running.
 */
app.get('/', (req, res) => {
    res.status(200).send('VIT Full Stack Question Paper API is running. Ritesh Pradhan [22BAI1055] ritesh.pradhan2022@vitstudent.ac.in. Use POST /bfhl to submit data.');
});


// Start the server and listen for incoming requests
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});