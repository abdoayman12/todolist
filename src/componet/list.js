import { useToast } from '../context/toasContext';
import Grid from "@mui/material/Grid"
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useToDoContext } from '../context/contextAllToDo';

export default function List({toDoList, DeletState, updateState}){
    const { dispathList } = useToDoContext();
    const { showAlert } = useToast();
    // delet clicked
    function deletList(){
        DeletState(toDoList);
    }
    // delet clicked
    
    // checked clicked
    function handleChecked(){
        dispathList({type: "completed", paylud: toDoList});
        showAlert('تم تعديل بنجاح');
    }
    // checked clicked

    // upd clicked
    function updList(){
        updateState(toDoList);
    }
    // upd clicked
    return(
        <>
            <div className="list">
                <Grid container spacing={2}>
                    <Grid size={8}>
                        <div className="info">
                            <h2
                                style={{textDecoration: toDoList.checked ? "line-through #fff 2px" : "none"}}
                            >{toDoList.title}</h2>
                            <p>{toDoList.body}</p>
                        </div>
                    </Grid>
                    <Grid display={'flex'} alignItems={'center'} justifyContent={'flex-end'} size={4}>
                        <div className="icons">
                            {/* CHECK BUTTON*/}
                            <IconButton  onClick={() => handleChecked(toDoList.id)} style={{width: '38px', height: '38px'}} color="success">
                                <CheckIcon className={toDoList.checked ? 'iconsBtn yes' : 'iconsBtn'} style={{border: '2px solid', borderRadius: '50%', padding: '5px',width: '20px', height: '20px', fontSize: '15px', background: 'white'}}/>
                            </IconButton>
                            {/* CHECK BUTTON*/}

                            {/* UPDAT BUTTON*/}
                            <IconButton  onClick={() => updList()} style={{width: '38px', height: '37px'}} color="primary">
                                <EditIcon  className='iconsBtn' style={{border: '2px solid', borderRadius: '50%', padding: '5px',width: '20px', height: '20px', fontSize: '15px', background: 'white'}}/>
                            </IconButton>
                            {/* UPDAT BUTTON*/}

                            {/* DELET BUTTON*/}
                            <IconButton onClick={() => deletList()} style={{width: '38px', height: '38px'}} color="error">
                                <DeleteOutlineIcon className='iconsBtn' style={{border: '2px solid', borderRadius: '50%', padding: '5px',width: '20px', height: '20px', fontSize: '15px', background: 'white'}}/>
                            </IconButton>
                            {/* DELET BUTTON*/}
                        </div>
                    </Grid>
                </Grid>
            </div>
        </>
    )
}