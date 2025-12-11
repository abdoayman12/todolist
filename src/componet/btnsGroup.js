import ToggleButton from '@mui/material/Button';
import ToggleButtonGroup from '@mui/material/ButtonGroup';
import { useBTNGroup } from '../context/btnGroupContext';

export default function BtnGroup() {
    const {dispathBTN} = useBTNGroup();
    function handleClick(e){
        let btns = document.querySelectorAll(".btns");
        btns.forEach(btn=>{
            btn.classList.remove("active");
        });
        e.target.classList.add("active");
        dispathBTN({type: 'click', payloud: e.target.value});
    }
    return (
        <ToggleButtonGroup
            
            color='black'
            variant="outlined"
            aria-label="Basic button group"
            size='large'
        >
            <ToggleButton onClick = {handleClick} className='btns' color='primary' value="noAct">غير منجز</ToggleButton>
            <ToggleButton onClick = {handleClick} className='btns' color='primary' value="Active">منجز</ToggleButton>
            <ToggleButton onClick = {handleClick} className='btns active' color='primary' value="All">الكل</ToggleButton>
        </ToggleButtonGroup>
    );
}