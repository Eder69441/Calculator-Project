import { useState } from "react";
import Calculator from "./components/Calculator";

function App() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  const handleButtonClick = (value) => {
    switch (value) {
      case "C":
        setDisplay("0");
        setFirstNumber(null);
        setOperator(null);
        break;

      case "+":
        setFirstNumber(display);
        setOperator("+");
        setWaitingForSecondNumber(true);
        break;
      case "=":
        let num1 = null
        let num2 = null
        let result = 0

        switch (operator) {

          case "+":
            num1 = parseFloat(firstNumber)
            num2 = parseFloat(display);
            result = num1 + num2
            setDisplay(result.toString())
            break
        }

        setFirstNumber(null);
        setOperator(null);
        setWaitingForSecondNumber(false);
        break;

      default:
        if (waitingForSecondNumber) {
          setDisplay(value);
          setWaitingForSecondNumber(false);
        } else {
          if (display === "0") {
            setDisplay(value);
          } else {
            setDisplay(display + value);
          }
        }
        break;
    }
    console.log(firstNumber, operator, display);
  };

  return (
    <>
      <Calculator display={display} onButtonClick={handleButtonClick} />
    </>
  );
}

export default App;
