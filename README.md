# Dodgy Dave's Stock Predictions

A playful stock-prediction demo that lets users enter up to three stock tickers and generate a report. This project is for demonstration and learning purposes only.

**Disclaimer:** This is not real financial advice. Predictions and reports are not guaranteed to be accurate.

## Project Overview

- Enter up to three stock tickers.
- Generate a stock report through the backend API.
- View the report in the browser.

## Repositories

- Frontend: https://github.com/reevemphilip/ai-stock-predictor
- Backend: https://github.com/reevemphilip/gemini-api-practice

## Requirements

- Python 3, to run the frontend's local static server
- Node.js and npm, to run the backend

## Run Locally

### 1. Start the backend

In one terminal, navigate to the backend repository:

    cd ~/QA-Portfolio/gemini-api-practice

Follow the backend README to install dependencies and configure environment variables. Start the API server:

    node server.js

The backend should run at http://localhost:3000.

### 2. Start the frontend

Open a second terminal and run:

    cd ~/QA-Portfolio/ai-stock-predictor
    python3 -m http.server 8000

Open http://localhost:8000 in your browser.

Keep both terminal sessions running while using the app.

## API

The frontend sends requests to the local backend at http://localhost:3000:

- POST /api/stocks — retrieves stock data for the selected ticker and date range.
- POST /api/report — requests a generated report.

See the backend repository's README for endpoint details and environment configuration.
