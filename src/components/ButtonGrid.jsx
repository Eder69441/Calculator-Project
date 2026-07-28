import Button from "./Button"

const ButtonGrid = ({value}) => {
    const buttons = [
        "7","8","9","÷",
        "4","5","6","x",
        "1","2","3","-",
        "0",".","=","+", "C",]
        

  
    return (
        <div className="grid grid-cols-4 gap-2">
            {buttons.map(button => (
                <Button key={button}
                value={button}/>
                ))}

        </div>
    )
}
export default ButtonGrid