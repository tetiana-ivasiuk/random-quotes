const quotes = [
  'Life is like riding a bicycle. To keep your balance, you must keep moving. - Albert Einstein',
  'Be the change that you wish to see in the world. - Mahatma Gandhi',
  'Be yourself; everyone else is already taken. - Oscar Wilde',
]

const quoteElement = document.getElementById('quote')
const generateBtn = document.getElementById('generate-btn')

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length)
  console.log(randomIndex)
  const randomQuote = quotes[randomIndex]
  quoteElement.textContent = randomQuote
}

generateBtn.addEventListener('click', generateRandomQuote)