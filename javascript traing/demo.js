//es5
// function add(x,y){
//     return x+y;
// }

// console.log(add(2,3));



//Arrow Function expression is a compact alternative to a traditional function expression
// Arrow function can't be used in all situations...



// const Sum =(x,y)=>x+y;

// console.log((Sum(5,5)));

// const getUser =()=>({name: 'rio', city:'dgl'});

// console.log(getUser);


// function addToCard(){
//     this.prouductname='laptop';

//     this.getproduct = function(){
//         console.log(this);
//         const that =this;
//         setTimeout(function(){
//             console.log(that);
//             console.log(that.prouductname)
//         },1000)
//     }
// }

// let obj =new addToCard();
// obj.getproduct();

// let a=110,b=1;



// function addtion(a,b=10){
 
// console.log(a+b);


// }

// addtion(a,b);
// addtion(102,1);
// addtion('abc',12);
// addtion(1);
// addtion(0);


// function rio(c,d){
//     let e=(c+d/c-d);
   
//     return e;
    
    
// }

// console.log(  rio(5,9));


// let num=10;

// function add(num){
//    if(num%2==0){
//     return 'even';
//    }else
//    {
//     return 'add';
//    }
// }

// console.log(add(num));

//callback function "oru function ennuru function ku parameter call pannurathu or arrugument call pannurathu...."

let add = (a) => a*5;
console.log(add(5));

  let demo = (b)=> b/2;
  console.log(demo(9));

// js object 

let x={};
console.log( typeof x);

// object la oru particuler value get pannurathuku use akum...

let engine="bmw,tata"
 
let car ={
    name : engine+ ', bmw',
    brand: 'bmw',
    price : 5000000
    

}

console.log(car.name);

// delete car.brand;
console.log(car);

let inicial='v'
let user={
  name: inicial+ '.Gopal',
  age:23,
  College:'nsn'
}


// delete user.name;

 console.log(user);

// let user={};

// user['name']='gopal';
// console.log(user);
// user['name']='v.gopal';
// console.log(user);
// delete user['name'];
// console.log(user);
 

//in opeator.......

let mens={
  name:'riokrish',
  age:24,
  place:'dindigul'
};

// console.log( "name" in mens);
for(key in mens){
  console.log(key);
}


for(key in mens){
  console.log(mens[key]);
}

//consectors  spl function inside the a class
//object ku default value set panna..
//properties initialize panna... code run panna, object create aagumbothu...

let profile={
  name:'gopal',
  age:12,
};

function pop(){
  this.name='gopLll',
  this.native='Dglllll',
  this.age=23333333333
}

let gopal=new pop( );

console.log(gopal);

//new  key word kotothu tha consritor la call panna mutium

let name={
  peru:'krishnan',
}

function Details(a){
  this.peru=a;
}

let kkk=new Details('werty');
const ravi=new Details('ravichanr')
let mass=new Details('massSiva');

console.log(kkk);
console.log(mass);
console.log(ravi);

function maths(){
  this.mark1=123,
  this.mark2=456,
  this.total=function(mark3){

    return this.mark1+this.mark2+mark3;
  }
}
 
let result=new maths();

console.log(result.total(100));
console.log(result.total(500));




