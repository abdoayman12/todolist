export default function btnGroupReducer(curruntBTN, {type, payloud}){
    switch(type){
        case "click": {
            return payloud;
        }
        default :{
            throw Error("this is not action" + type);
        }
    }
}