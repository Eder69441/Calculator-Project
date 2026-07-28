import Button from "./Button"

const ButtonGrid = ({onButtonClick}) => {
    const buttons = [
        "7","8","9","÷",
        "4","5","6","x",
        "1","2","3","-",
        "0",".","=","+", "C",]
        

  
    return (
        <div className="grid grid-cols-4 gap-2">
            {buttons.map(prevbutton => (
                <Button key={prevbutton}
                value={prevbutton} onClick={onButtonClick}/>
                ))}

        </div>
    )
}
export default ButtonGrid