import {v4 as uuidv4} from 'uuid';
class Obg {
    constructor(id, title, body, checked){
        this.id = id;
        this.title = title;
        this.body = body;
        this.checked = checked;
    };
};
export default function reducerAddList(curruntListReducer, {type, paylud}){
    switch(type) {
        case "add": {
            let obg = new Obg(uuidv4(), paylud.title, "", false);
            localStorage.setItem("lists", JSON.stringify([...curruntListReducer, obg]));
            return [...curruntListReducer, obg];
        }
        case "delet": {
            let newToDo = [...curruntListReducer].filter(list => list.id !== paylud.id);
            localStorage.setItem("lists", JSON.stringify(newToDo));
            return newToDo;
        }
        case "UPD":{
            let newClicked = curruntListReducer.map(list => list.id === paylud.id ? paylud : list);
            localStorage.setItem("lists", JSON.stringify(newClicked));
            return newClicked;
        }
        case "completed": {
            const newArray = curruntListReducer.map(list =>{
                if (list.id === paylud.id){
                    let newToDo = {...list, checked: !list.checked};
                    return newToDo;
                }
                return list;
            });
            localStorage.setItem("lists", JSON.stringify(newArray));
            return newArray;
        }
        case "local":{
            const localToDo = JSON.parse(localStorage.getItem("lists")) ?? [];
            return localToDo;
        }
        default :{
            throw Error("this not action" + type);
        }
    }
}