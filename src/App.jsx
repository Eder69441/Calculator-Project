import { useState } from "react";
import Calculator from "./components/Calculator";

function App() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  const num1 = parseFloat(firstNumber);
  const num2 = parseFloat(display);
  const operators = ["+", "-", "x", "÷"];

  const calculate = (num1, num2, operator) => {
    switch (operator) {
      case "+":
        return num1 + num2;

      case "x":
        return num1 * num2;

      case "-":
        return num1 - num2;

      case "÷":
        if (num2 === 0) {
          return "Math Error";
        } else {
          return num1 / num2;
        }

      default:
        return num2;
    }
  };

  const handleButtonClick = (value) => {
    

    if (operators.includes(value)) {
      setFirstNumber(display);
      setOperator(value);
      setWaitingForSecondNumber(true);
    }
    switch (value) {
      case "C":
        setDisplay("0");
        setFirstNumber(null);
        setOperator(null);
        break;

      case "=":
        const result = calculate(num1, num2, operator);
        setDisplay(result.toString());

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
  };

  return (
    <>
      <Calculator display={display} onButtonClick={handleButtonClick} />
    </>
  );
}

export default App;
