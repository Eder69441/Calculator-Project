import Display from './Display'
import ButtonGrid from './ButtonGrid'

const Calculator = ({display, onButtonClick}) => {

    return (
        <div>
            <Display display={display}/>
            <ButtonGrid onButtonClick={onButtonClick} />
                        

        </div>
    )
}
export default Calculator