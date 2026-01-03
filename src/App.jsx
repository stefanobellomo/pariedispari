import { useState } from 'react'

function App() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  const [sumEven, setSumEven] = useState(0)
  const [sumOdd, setSumOdd] = useState(0)
  const [evenNumbers, setEvenNumbers] = useState([]);
  const [oddNumbers, setOddNumbers] = useState([]);

  const filteredNumber = () => {

    const evenNumb = []
    const oddNumb = []

    let sumEven = 0
    let sumOdd = 0

    for (let i = 0; i < numbers.length; i++) {
      if (numbers[i] % 2 === 0) {
        evenNumb.push(numbers[i])
        sumEven += numbers[i]
      } else {
        oddNumb.push(numbers[i])
        sumOdd += numbers[i]
      }
    }

    setEvenNumbers(evenNumb)
    setOddNumbers(oddNumb)
    setSumEven(sumEven)
    setSumOdd(sumOdd)

    console.log("Numeri pari:", evenNumb);
    console.log("Numeri dispari:", oddNumb);
    console.log("Somma numeri pari:", evenSum);
    console.log("Somma numeri dispari:", oddSum);
  }

  return (
    <>
      <div>
        <button onClick={filteredNumber}>Calcola numeri pari e dispari</button>
        <div>
          <h3>Numeri pari:</h3>
          <p>{evenNumbers.join(', ')}</p>
          <h3>Somma numeri pari:</h3>
          <p>{sumEven}</p>
        </div>
        <div>
          <h3>Numeri dispari:</h3>
          <p>{oddNumbers.join(', ')}</p>
          <h3>Somma numeri dispari:</h3>
          <p>{sumOdd}</p>
        </div>
      </div>
    </>
  )
}

export default App
