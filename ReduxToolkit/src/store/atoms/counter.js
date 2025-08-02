import { atom } from "recoil";

 const counterAtom=atom({
    default:0,
    key:"counterAtom"
})

export default counterAtom;