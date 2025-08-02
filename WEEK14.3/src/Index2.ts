interface User{
    id:string,
    userName:string
}

interface Users{
    [key:string]:User
}

const user:Users={
    "ras@qd1":{
        id:'ras@12',
        userName:'Sahnawaz'
    },
    "ras@2":{
        id:"dsjd",
        userName:"jee"
    }
}

type Userage={
    [key:string]:number
}
const users:Userage={
    "raq@1":21,
    "raq@2":19
}
