// // // // // // // //value ke basis pr type decide kr liya is inference in ts
// // // // // // // let a = 5;
// // // // // // // let b = "Harshita"
// // // // // // // let c:number;

// // // // // // // // jb khudse bta rhe hai ki type kya hoga variable ka to use annotation kehte hai
// // // // // // // let d:number;
// // // // // // // d= 66

// // // // // // //we didn't use any type

// // // // // // // let product = {
// // // // // // //     name:"Harshita",
// // // // // // //     description:"hii hoe are you",
// // // // // // //     price:400
// // // // // // // }

// // // // // // // product.name.toLowerCase()

// // // // // // // product.description.toLowerCase()

// // // // // // //arrays

// // // // // // let items: Array<string| number> = ["harshi",1,"silky"]

// // // // // // //tuples: have fixed length

// // // // // // let location: [number,number]=[2838893,-199992];

// // // // // // let user:[number, string] = [123, "Harshita"];


// // // // // // // empty array (declare type too)

// // // // // // let b:string[][]


// // // // // // // no write operation performed , not modified

// // // // // // let e:readonly string[] = ["apple","orange"]


// // // // // //object 

// // // // // // let user1:{

// // // // // //     readonly _id:number,
// // // // // //     name:string,
// // // // // //     email?:string,
// // // // // //     age?:number
// // // // // // }

// // // // // // user1= {
// // // // // //     _id:89,
// // // // // //     name:"Alice",
// // // // // //     email:"Hatshita@gmail.com",
// // // // // //    age:30
// // // // // // }

// // // // // // if(user1.email)
// // // // // //     console.log(user1.email.toUpperCase())

// // // // // // if(user1.age)
// // // // // //     console.log(user1.age+49);


// // // // // // // type aliases (multiple type ek baar mai create krte hai hmesha pascal case se start hota hai)

// // // // // // type User ={
// // // // // //     readonly _id:string,
// // // // // //     name:string,
// // // // // //     email:string,
// // // // // //     age:number
// // // // // // }

// // // // // // type Product ={
// // // // // //     p_name:string,
// // // // // //     p_id:number
// // // // // // }

// // // // // // let user: User

// // // // // // user = {
// // // // // //     _id:"122",
// // // // // //     name:"Harshiii",
// // // // // //     email:"Harshita@gmail.com",
// // // // // //     age:12
// // // // // // }

// // // // // // let product: Product

// // // // // // product ={
// // // // // //     p_name:"banana",
// // // // // //     p_id:89
// // // // // // }


// // // // // // functions

// // // // // // type SUM = (a:number,b:number)=> number


// // // // // // const sum : SUM = (a,b) =>{ return a+b }

// // // // // // sum(4, 8)

 
// // // // // // function sum(a:number,b:number) : number {

// // // // // //     return a + b
// // // // // // }

// // // // // // type User ={
// // // // // //     _id:string,
// // // // // //     name:string,
// // // // // //     email:string,
// // // // // // }

// // // // // // function greet(user:User) :never{
// // // // // //     // return `hello , ${user.name}`
// // // // // //     // console.log(`hello , ${user.name}`)
// // // // // //     throw new Error(`hello , ${user.name}!`)
// // // // // // }

// // // // // // greet({
// // // // // //     _id:"123",
// // // // // //     name:"Alice",
// // // // // //     email:"Harshita@gmail.com"
// // // // // // })


// // // // // // // functional optional parameter(ye param starting mai nh aa skte hai)

// // // // // // function greetUser(name:string,age?:number) : void{
// // // // // //     console.log(`hello , ${name}! `)

// // // // // //     if(age !== undefined){
// // // // // //     if(age>18){
// // // // // //         console.log(`you are an adult`)

// // // // // //     }else{
// // // // // //         console.log(`you are not an adult`)
// // // // // //     }
// // // // // // }
// // // // // // }

// // // // // // greetUser("Alice");


// // // // // // // fun default param

// // // // // // function greetUserwithdefault (name:string,age:number=18):void{
// // // // // //     console.log(`Hello, ${name}!, your age is ${age}`)

// // // // // // }

// // // // // // greetUserwithdefault("Alice")


// // // // // // // func rest param

// // // // // // function sumAll(...numbers:number[]){
// // // // // //     return numbers.reduce((acc, curr) => acc + curr, 0)
// // // // // // }

// // // // // // console.log(sumAll(2,3,4,4,5,3,2))


// // // // // // union types (we use multiple datatypes but the unique property is only applied on particular type)

// // // // // // type Passcode = string | number


// // // // // // let passcode:Passcode = "hello" //string 

// // // // // // passcode =12345 // number

// // // // // // union of literals

// // // // // // type HttpMethod = "GET"| "POST" |"PUT"|"DELETE"

// // // // // // let method: HttpMethod

// // // // // // method= 'GET'
// // // // // // method='POST'
// // // // // // method="PUT"
// // // // // // method="DELETE"

// // // // // type User ={
// // // // //     readonly_id:string,
// // // // //     name:string,
// // // // //     email:string,
// // // // //     age: number
// // // // // }
// // // // // type FetchData = 
// // // // //             {status:200, user:User} |
// // // // //             {status:401, error:string}

// // // // // function getUserData() : FetchData{

// // // // //     return {
// // // // //         status:401,
// // // // //         error:"unauthorized"
// // // // //     }
// // // // // }        

// // // // // //narrowing 

// // // // // // type Admin ={
// // // // // //     name:string,
// // // // // //     deleteAll :() => void
// // // // // // }

// // // // // // type TeamLead = {
// // // // // //     name:string,
// // // // // //     manageTeam: () => void
// // // // // // }

// // // // // // type RegularUser = {
// // // // // //     name: string,
// // // // // // }

// // // // // // function performAction (user:Admin|
// // // // // //      TeamLead| RegularUser
// // // // // // ): void{
// // // // // //     if("deleteAll" in user){
// // // // // //         user.deleteAll()
// // // // // //     }else if ("manageTeam" in user){
// // // // // //         user.manageTeam()
// // // // // //     }else{
// // // // // //         console.log(`Hello , ${user.name}`)
// // // // // //     }
// // // // // // }


// // // // // class Admin {
// // // // //     name:string
// // // // //     deleteAll(): void{
// // // // //         console.log(`${this.name} deleted all.`)
// // // // //     }
// // // // //     constructor (name:string){
// // // // //         this.name = name
// // // // //     }
// // // // // }

// // // // // class Manager {
// // // // //     name:string
// // // // //     manageTeam(): void{
// // // // //         console.log(`${this.name} deleted all.`)
// // // // //     }
// // // // //     constructor (name:string){
// // // // //         this.name = name
// // // // //     }

// // // // // }

// // // // // class Employee{
// // // // //     name:string
   
// // // // //     constructor (name:string){
// // // // //         this.name = name
// // // // //     }
// // // // // }

// // // // // function greetUser1 (user:Admin| Manager|Employee): void{

// // // // //     if(user instanceof Admin){
// // // // //         console.log(`Hello, Admin!`)
// // // // //     }

// // // // //     if(user instanceof Manager){
// // // // //         console.log(`Hello, Manager!`)
// // // // //     }

// // // // //     if(user instanceof Employee){
// // // // //         console.log(`Hello, Employee!`)
// // // // //     }

// // // // // }

// // // // // const user = new Employee("aliya")

// // // // // greetUser1(user)

// // // // //optional chiaining

// // // // type User={
// // // //     readonly_id:string,
// // // //     name:string,
// // // //     email:string,
// // // //     age: number,
// // // //     // address?: {
// // // //     //     state:string
// // // //     // }
// // // // }

// // // // // function greet (user?:User) {
// // // // //     console.log(user?.address?.state)
// // // // // }


// // // // // nullisg coillising

// // // // function greet (user?:User) {
// // // //     console.log(console.log(user?.name??"hello"))
// // // // }

// // // // greet({
// // // //     readonly_id: "1",
// // // //     name:'hk',
// // // //     email:"harshita@gmail.con",
// // // //     age:90
// // // // })



// // // interface User  {
// // //     readonly _id: string,
// // //     email:string,
// // //     hashedPassword: string,
// // //     name: string,
// // //     createdAt: Date,
// // //     updatedAt: Date
// // // }

// // // //dto (data tranfer object)
// // // type USerRequestBody = Pick<User,"email" | "name">

// // // type UserResponse = Omit<User, "hashedPassword"|"createdAt"| "updatedAt">

// // // //sbhi user properties ko optional bna dega
// // // type UpdatedUser = Partial<User>

// // // type ReadOnlyUser = Readonly<User>

// // // type RequiredUser = Required<User>

// // // const user :RequiredUser={
// // //     _id:"1",
// // //     email:"alice@gmail.com",
// // //     hashedPassword:"188hhat",
// // //     name:"Alice",
// // //     createdAt: new Date(),
// // //     updatedAt: new Date()
// // // }

// // // // record used for maintaining cache 

// // // // const usercache: Record<string,User> = {
// // // //     "user_1":{
// // // //          _id:"1",
// // // //     email:"alice@gmail.com",
// // // //     hashedPassword:"188hhat",
// // // //     name:"Alice",
// // // //     createdAt: new Date(),
// // // //     updatedAt: new Date()
// // // //     }
// // // // }

// // // type Username = string| null | undefined

// // // type DefiniteUsername = NonNullable<Username>

// // export interface User {
// //     name:string,
// //     email:string,
// //     getname(): string | undefined

// // }

// // interface Admin{
// //     role:"Admin"| "manager"|"Employee"
// // }

// // class UserClass implements User, Admin{
// //     email: string
// //     name: string
// //     role:"Admin"| "manager"|"Employee"

// //     getname(): string | undefined {
// //         return this.name
        
// //     }

// //     constructor (email:string,name:string,role:"Admin"| "manager"|"Employee"){
// //         this.name = name
// //         this.email= email
// //         this.role= role
// //     }
// // }

// // // const user = new UserClass("Alice","Harshita@gmail.com","Admin")

// // let data:unknown = JSON.parse('{"status":"ok"}')


// // if(typeof data == "object" && data != null && "status" in data){
// //     data.status
// // }

// //satisfies

// // interface User{
// //     name:string,
// //     readonly _id:string,
// //     role:"admin"| "manager"
// // }

// // const user = {
// //     _id:"1",
// //     name:"Alie",
// //     role:"admin"
// // } satisfies User

// // keyof

// // interface User{
// //     name:string,
// //     readonly _id:string,
// //     role:"admin"| "manager"|"employee"
// // }


// // type Keys = keyof User  // "_id"| "name" |"role"


// //typeof

// // let user ={
// //      name:"Alice",
// //      _id:"1",
// //     role:"admin"
// // }

// // type User = typeof user 


// //const 

// let user ={
//       name:"Alice",
//     _id:"1",
//     role:"admin"
// } as const 

// user.role ="manager" // doesnt get updated


//Enums(set of constants)

// enum Role{
//     Admin ="admin",
//     Manager = "manager",
//     Employee= "employee"

// }

// generic

// function getFirstElement<T>(arr: T[]) :T | undefined{

//     return arr[0]

// }

// let firstNumber = getFirstElement(["a","b","c",1,2])


interface User {
    readonly _id: string,
    name:string,
    role:"Admin" | "manager"
}

function getUserData(id: string) :Promise<User>{

    return Promise.resolve({
        _id: id,
        name:"Alice",
        role:"Admin"
    })
}

type UserType = Awaited <ReturnType <typeof  getUserData>>