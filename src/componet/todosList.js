import List from './list';
import BtnGroup from './btnsGroup';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useState, useMemo, useEffect } from 'react';
import { useToast } from '../context/toasContext';
import { useToDoContext } from '../context/contextAllToDo';
import { useBTNGroup } from '../context/btnGroupContext';

export default function TodosList(){
    // value input
    const [valueInp, setValueInp] = useState("");
    const { showAlert } = useToast();
    const [openDelet, setOpenDelet] = useState(false);
    const [openUPD, setOpenUPD] = useState(false);
    const [toDoList, setToDoList] = useState({});
    const {listReducer, dispathList} = useToDoContext();
    const {btn} = useBTNGroup();
    // save todo in localStorge
    useEffect(()=>{
        dispathList({type: 'local'});
    }, [dispathList]);
    // save todo in localStorge
    function addList(){
        if (valueInp !== ''){
            dispathList({type: 'add', paylud: {title: valueInp}});
            setValueInp("");
            showAlert("تم الاضافه بنجاح");
        }
    }
    onkeydown = function(e){
        if (e.key === 'Enter'){
            addList();
        } 
    }
    // delet clicked
    function handleOpenDelet(todo){
        setOpenDelet(true);
        setToDoList(todo);
    }
    function handleCloseDelet(){
        setOpenDelet(false);
    }
    function handleDelet(){
        dispathList({type: 'delet', paylud: toDoList});
        setOpenDelet(false);
        showAlert('تم الحذف بنجاح');
    }
    // delet clicked

    // upd clicked
    function handleUpdState(todo){
        setOpenUPD(true);
        setToDoList(todo);
    }
    function handleUPD(){
        if (toDoList.title !== ''){
            dispathList({type: 'UPD', paylud: toDoList});
            setOpenUPD(false);
            showAlert('تم تعديل بنجاح');
        }
    }
    function handleCloseUPD(){
        setOpenUPD(false);
    }
    // use memo completed list
    const completedList = useMemo(()=>listReducer.filter(list => list.checked) , [listReducer]);
    // use memo not completed list
    const notCompletedList = useMemo(() =>listReducer.filter(list => !list.checked) , [listReducer]);
    // conditon to list to render
    let toDoListToReanender = [];
    btn  === 'Active' ? toDoListToReanender = completedList :
    btn  === 'noAct' ? toDoListToReanender = notCompletedList :
    toDoListToReanender = listReducer;
    let toDoJsx = toDoListToReanender.map(list =>{
        return <List key={list.id} toDoList={list} DeletState={handleOpenDelet} updateState={handleUpdState}/>
    })
    // upd clicked
    return(
        <div className='toListParent'>
            <h1>مهامى</h1>
            <div style={{marginBottom: '20px'}} className='btns-group'>
                <BtnGroup/>
            </div>
            {/* DELET DIALOG */}
            <Dialog
                open={openDelet}
                onClose={handleCloseDelet}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                className="delet"
                >
                <DialogTitle color='primary' id="alert-dialog-title">
                    هل انت متاكد من رغبتك فى حذف المهمه
                </DialogTitle>
                <DialogContent>
                    <p>لا يمكنك التراجع عن الحذف فى حال اختيار زر الحذف</p>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDelet}>اغلاق</Button>
                    <Button onClick={handleDelet} autoFocus>نعم قم بالحذف</Button>
                </DialogActions>
            </Dialog>
            {/* DELET DIALOG */}

            {/* updata DIALOG */}
            <Dialog
                open={openUPD}
                onClose={handleCloseUPD}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                className="UPD"
                >
                <DialogTitle color='primary' id="alert-dialog-title">
                    تعديل المهمة
                </DialogTitle>
                <DialogContent>
                    <TextField value={toDoList.title} onChange={(e)=> setToDoList({...toDoList, title: e.target.value})} id="outlined-basic" label="عنوان" variant="standard" />
                    <TextField value={toDoList.body} onChange={(e)=> setToDoList({...toDoList, body: e.target.value})} id="outlined-basic" label="تفاصيل" variant="standard" />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseUPD}>اغلاق</Button>
                    <Button onClick={handleUPD}>تعديل</Button>
                </DialogActions>
            </Dialog>
            {/* update DIALOG */}

            <div className='lists'>
                {toDoJsx}
            </div>
            <div className='addList'>
                <Button disabled={valueInp.length < 1} onClick={addList} variant="contained">اضافه</Button>
                <TextField color='primary' value={valueInp} onChange={(e)=> setValueInp(e.target.value)} id="outlined-basic" label="عنوان المهمة" variant="outlined" />
            </div>
        </div>
    )
}