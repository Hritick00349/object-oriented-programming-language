// let obj = {
//    a : 1,
//    b : "harry"  
// }
// console.log(obj)

// let animal = {
//     eats: true
// };

// let rabbit = {
//     jump: true
// };

// rabbit._proto_ = animal; // sets rabbit.[[prototype]] = animal

class Animal {
    constructor(name){
        this.name = name 
        console.log("object is created.......")
}
       eats(){
        console.log("kha raha hoon")
       } 
       jumps(){
        console.log("kood raha hoon ")
       }
    }
     class lion extends Animal{ 
              constructor(name){ 
              super(name)
             console.log("object is created and also a lion is created ")
         }
          eats(){
            super.eats()
        console.log("kha raha hoon roar ")
       } 
      } 

   let a = new Animal("bunny");
   console.log(a)
   
   let l = new lion("sheru")
   console.log(l)
