# Bajaj Finserv Health - Full Stack Assessment (VIT)

This repository contains the solution for the Full Stack assessment task provided by Bajaj Finserv Health as part of the Vellore Institute of Technology (VIT) campus recruitment process.

The project consists of a REST API built with Node.js and Express.js, hosted on Vercel. The API processes an array of data and returns a structured JSON response categorizing the elements as per the problem statement.

## Candidate Details

-   **Name**: Ritesh Pradhan
-   **User ID**: `ritesh_pradhan_30122003`
-   **College Roll Number**: `22BAI1055`
-   **College Email ID**: `ritesh.pradhan2022@vitstudent.ac.in`
-   **Personal Email ID**: `riteshpradhan2003@gmail.com`

## 🚀 Live API Endpoint

The API is hosted on Vercel and is publicly accessible.

-   **Method**: `POST`
-   **URL**: `https://vit-bfhl-task.vercel.app/bfhl`

## 🛠️ Tech Stack

-   **Backend**: Node.js, Express.js
-   **Hosting**: Vercel
-   **Version Control**: Git & GitHub

## ✅ Features & Requirements Met

-   [x] **REST API:** A single `POST` endpoint at `/bfhl`.
-   [x] **Input Validation:** Gracefully handles requests where the `data` field is missing or not an array.
-   [x] **Data Processing:**
    -   [x] Correctly separates even and odd numbers.
    -   [x] Correctly identifies and separates alphabetic characters.
    -   [x] Correctly identifies and separates special characters.
-   [x] **Output Formatting:**
    -   [x] Returns all required fields: `is_success`, `user_id`, `email`, `roll_number`, etc.
    -   [x] Converts all alphabets in the response array to **UPPERCASE**.
    -   [x] Returns all numbers (in arrays and the sum) as **strings**.
    -   [x] Correctly calculates the `sum` of all numbers.
    -   [x] Implements the `concat_string` logic (reversed alphabetical characters in alternating caps).
-   [x] **Hosting:** Deployed successfully and is publicly accessible.
-   [x] **Error Handling:** Uses a `try...catch` block to handle unexpected server errors and return a meaningful response.

## 🧪 How to Test the Live API

You can use any API client like Postman or a simple `curl` command in your terminal.

### Example A

**Request:**
```bash
curl -X POST https://vit-bfhl-task.vercel.app/bfhl \
-H "Content-Type: application/json" \
-d '{
"data": ["a","1","334","4","R", "$"]
}'
```
**Response:**
```json
{
    "is_success": true,
    "user_id": "ritesh_pradhan_30122003",
    "email": "ritesh.pradhan2022@vitstudent.ac.in",
    "roll_number": "22BAI1055",
    "odd_numbers": ["1"],
    "even_numbers": ["334", "4"],
    "alphabets": ["A", "R"],
    "special_characters": ["$"],
    "sum": "339",
    "concat_string": "Ra"
}
```

### Example B

**Request:**
```bash
curl -X POST https://vit-bfhl-task.vercel.app/bfhl \
-H "Content-Type: application/json" \
-d '{
"data": ["2","a", "y", "4", "&", "-", "*", "5","92","b"]
}'
```
**Response:**
```json
{
    "is_success": true,
    "user_id": "ritesh_pradhan_30122003",
    "email": "ritesh.pradhan2022@vitstudent.ac.in",
    "roll_number": "22BAI1055",
    "odd_numbers": ["5"],
    "even_numbers": ["2", "4", "92"],
    "alphabets": ["A", "Y", "B"],
    "special_characters": ["&", "-", "*"],
    "sum": "103",
    "concat_string": "ByA"
}
```

### Example C

**Request:**
```bash
curl -X POST https://vit-bfhl-task.vercel.app/bfhl \
-H "Content-Type: application/json" \
-d '{
"data": ["A", "ABcD", "DOE"]
}'
```
**Response:**
```json
{
    "is_success": true,
    "user_id": "ritesh_pradhan_30122003",
    "email": "ritesh.pradhan2022@vitstudent.ac.in",
    "roll_number": "22BAI1055",
    "odd_numbers": [],
    "even_numbers": [],
    "alphabets": ["A", "ABCD", "DOE"],
    "special_characters": [],
    "sum": "0",
    "concat_string": "EoDdCbAa"
}
```

## ⚙️ How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/RITESHP36/vit-bfhl-task.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd vit-bfhl-task
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Start the server:**
    ```bash
    npm start
    ```
5.  The server will be running on `http://localhost:3000`. You can now use the `curl` commands above with this local URL.

## 📁 Project Structure

```
.
├── index.js          # Main Express server logic and API endpoint
├── package.json      # Project metadata and dependencies
├── vercel.json       # Configuration file for Vercel deployment
└── README.md         # This file
```