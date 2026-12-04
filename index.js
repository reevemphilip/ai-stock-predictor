import { dates } from './utils/dates.js'

const tickersArr = []

const generateReportBtn = document.querySelector('.generate-report-btn')

generateReportBtn.addEventListener('click', fetchStockData)

document.getElementById('ticker-input-form').addEventListener('submit', (e) => {
    e.preventDefault()
    
const tickerInput = document.getElementById('ticker-input')
const label = document.getElementsByTagName('label')[0]

if (tickerInput.value.trim().length <= 2) {
    label.style.color = 'red'
    label.textContent = 'Please enter a valid ticker (at least 3 characters).'
} else if (tickersArr.length >= 3) {
    label.style.color = 'red'
    label.textContent = 'You can add a maximum of 3 stock tickers.'
} else {
    label.style.color = ''
    label.textContent = 'Add up to 3 stock tickers below to get a super accurate stock predictions report 👇'

    const newTickerStr = tickerInput.value.trim()
    tickersArr.push(newTickerStr.toUpperCase())
    tickerInput.value = ''
    generateReportBtn.disabled = false
    renderTickers()
}
})

function renderTickers() {
    const tickersDiv = document.querySelector('.ticker-choice-display')
    tickersDiv.innerHTML = ''
    tickersArr.forEach((ticker) => {
        const newTickerSpan = document.createElement('span')
        newTickerSpan.textContent = ticker
        newTickerSpan.classList.add('ticker')
        tickersDiv.appendChild(newTickerSpan)
    })
}

const loadingArea = document.querySelector('.loading-panel')
const apiMessage = document.getElementById('api-message')

async function fetchStockData() {
    document.querySelector('.action-panel').style.display = 'none'
    loadingArea.style.display = 'flex'

    try {
        const stockData = await Promise.all(tickersArr.map(async (ticker) => {
            const response = await fetch('http://localhost:3000/api/stocks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ticker,
                    startDate: dates.startDate,
                    endDate: dates.endDate
                })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || `Unable to fetch data for ${ticker}.`)
            }

            apiMessage.innerText = 'Creating report...'
            return JSON.stringify(data)
        }))

        await fetchReport(stockData.join('\n'))
    } catch (err) {
        loadingArea.innerText = 'There was an error fetching stock data.'
        console.error('Stock data error:', err)
    }
}

async function fetchReport(data) {
    try {
        const response = await fetch('http://localhost:3000/api/report', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prompt: `Summarize the historical stock data below using exactly this format:

TSLA
Price movement: [brief description]
Trading volume: [brief description]

AAPL
Price movement: [brief description]
Trading volume: [brief description]

Use only tickers present in the data, and include each ticker once.
Use plain text only. Do not use Markdown, asterisks, forecasts, or trading recommendations.
If a value is unavailable, say so rather than guessing.

${data}`
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Unable to generate the report.');
        }

        renderReport(result.text);
    } catch (err) {
        console.error('Gemini report error:', err);
        loadingArea.innerText = 'There was an error generating the report.';
    }
}

function renderReport(output) {
    loadingArea.style.display = 'none'
    const outputArea = document.querySelector('.output-panel')
    const report = document.createElement('p')
    outputArea.appendChild(report)
    report.textContent = output
    outputArea.style.display = 'flex'
}