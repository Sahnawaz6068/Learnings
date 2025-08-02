let a:string="Sahnawaz";
console.log(a);

//Type of user
type userType={
    name:string,
    age:number,
    lastName:string
   };
//Define function
function greet1(user:userType){
	  console.log("hello"+user.name);
	};

//user 
       let user1:userType={
            name:"Sahnawaz",
            age:21,
            lastName:"Hussain"
        };
        //or 
        // let user2:{
        //     firstName:string,
        //     lastName:string,
        //     email:string
        // }={
        //     firstName:"Sahnawaz",
        //     lastName:"Hussain",
        //     email:"sahnawaz@gmail.com"
        // }

        greet1(user1);

        	//Function call


	greet1({
		name:"Sahnawaz",
		age:21,
        lastName:"Hussain"
		})
//____________________________________________________________________________________
        interface user2{
            firstName:string,
            lastName:string,
            email:string
        }

        let user0:user2={
            firstName:"Sahnawaz",
                lastName:"Hussain",
                email:"sahnawaz@123"
        }
        console.log(user0)
//______________________________________________________________________________________
interface ToDoInput{
    todo:{
        title:string,
        description:string,
        done:boolean
        };
        lastDoneAt:Date;
}

// function Todo(prop:ToDoInput){
//     return<>
//     <Todo todo={{
//         title:"Do dsa",
//         description:"Do dsa in javascript with sanket singh",
//         done:false
//     }},
//     lastDoneAt={new Date()} />
//     </>
// }