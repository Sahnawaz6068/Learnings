import { atom, selector } from "recoil";

 const counterAtom=atom({
    default:0,
    key:"counterAtom"
})

export default counterAtom;

//make selector
export const evenSelector=selector({
    key:"evenSelector",
    get:function({get}){
        const currentCount=get(counterAtom);
        const isEven=(currentCount%2===0)
        return isEven
    }
})