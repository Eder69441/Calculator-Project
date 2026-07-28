import { useState } from "react";
import Calculator from "./components/Calculator";

function App() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumbre] = useState(null);
  const [operator, setOperator] = useState(null);

  const handleButtonClick = (value) => {
    setDisplay(value);
    switch (value) {
      case "C":
        setDisplay("0");
        setFirstNumbre(null);
        setOperator(null);
        break;
      default:
        if (display === "0") {
          setDisplay(value);
        } else {
          setDisplay(display + value);
        } 
        break
    }
  };

  return (
    <>
      <Calculator display={display} onButtonClick={handleButtonClick} />
    </>
  );
}

export default App;
