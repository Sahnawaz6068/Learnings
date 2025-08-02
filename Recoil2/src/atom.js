import { atom, selector } from "recoil";

export const network=atom ({
    key:"network",
    default:102
})

export const job=atom ({
    key:"job",
    default:0
})

export const message=atom ({
    key:"nmessage",
    default:12
})

export const notification=atom ({
    key:"notification",
    default:0
})

export const totalCountAtom=selector({
    key:"totalCountAtom",
    get:({get})=>{
        const networkCount=get(network);
        const jobCount=get(job);
        const messageCount=get(message);
        const notificationCount=get(notification);
        return networkCount+jobCount+messageCount+notificationCount
    }
})
//HardCoded data 