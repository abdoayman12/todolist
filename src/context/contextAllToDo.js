// all todos provider in list by useReducer
import { createContext, useContext, useReducer } from "react";
import reducerAddList from "../reducer/addListReducer";

let ToDoContext = createContext([]);
const ToDosProvider = ({children}) => {
    const [list, dispathListReducer] = useReducer(reducerAddList, []);
    return(
        <ToDoContext.Provider value={{
            listReducer: list,
            dispathList: dispathListReducer,
        }}>
            {children}
        </ToDoContext.Provider>
    )
}
export const useToDoContext = () => useContext(ToDoContext);
export default ToDosProvider;