// // // // // // // // // // // // // // // // // // // let userName = ("Ali") ;
// // // // // // // // // // // // // // // // // // // const score = 95 ;
// // // // // // // // // // // // // // // // // // // console.log("Welcome " + userName + " Your Score :" + score);

// // const { createElement } = require("react");

// // // // // // // // // // // // // // // // // // const bookName = " Atomic Habits" ;
// // // // // // // // // // // // // // // // // // const writer = "J Alexander" ;
// // // // // // // // // // // // // // // // // // let translate = "Alireza" ;

// // // // // // // // // // // // // // // // // // document.write(" نام کتاب : " + bookName + "<br>" + " نویسنده : "  + writer + "<br>" + " مترجم : " + translate) ;

// // // // // // // // // // // // // // // // // // let userScore = 60 ;

// // // // // // // // // // // // // // // // // // if( userScore >= 75){
// // // // // // // // // // // // // // // // // //     console.log("Succees");
    
// // // // // // // // // // // // // // // // // // }else{
// // // // // // // // // // // // // // // // // //     console.log("Failed");
    
// // // // // // // // // // // // // // // // // // }

// // // // // // // // // // // // // // // // // let accountBalance = 120000 ; 

// // // // // // // // // // // // // // // // // if ( accountBalance > 100000 ){
// // // // // // // // // // // // // // // // //     console.log(" وضعیت حساب عالی");
    
// // // // // // // // // // // // // // // // // }else if ( accountBalance >= 50000){
// // // // // // // // // // // // // // // // //     console.log(" وضعیت حساب متوسط ");
    
// // // // // // // // // // // // // // // // // }else{
// // // // // // // // // // // // // // // // //     console.log(" حساب نیازمند شارژ ");
    
// // // // // // // // // // // // // // // // // }

// // // // // // // // // // // // // // // // // for( let i = 0 ; i <= 10 ; i += 2){
// // // // // // // // // // // // // // // // //     console.log(i);
    
// // // // // // // // // // // // // // // // // }
// // // // // // // // // // // // // // // // // for ( let i = 0 ; i <= 10 ; i += 2){
// // // // // // // // // // // // // // // // //     console.log(i);
    
// // // // // // // // // // // // // // // // // }

// // // // // // // // // // // // // // // // // function sayHello (name){
// // // // // // // // // // // // // // // // //     console.log("Hello " + name + " Welcome" );
    
// // // // // // // // // // // // // // // // // }
// // // // // // // // // // // // // // // // // sayHello("Alireza")
// // // // // // // // // // // // // // // // // sayHello("Maria")

// // // // // // // // // // // // // // // // function calculateSum(a,b){
// // // // // // // // // // // // // // // //     return a+b ;
// // // // // // // // // // // // // // // // }
// // // // // // // // // // // // // // // // let result = calculateSum(10 , 20) ; 
// // // // // // // // // // // // // // // // console.log( result);

// // // // // // // // // // // // // // // // function sayHello (name){
// // // // // // // // // // // // // // // //     return "Hi " + name ;
// // // // // // // // // // // // // // // // }
// // // // // // // // // // // // // // // // let greet = sayHello("Alireza")
// // // // // // // // // // // // // // // // console.log(greet);

// // // // // // // // // // // // // // // // let sayHello = (name) =>{
// // // // // // // // // // // // // // // //     return " Hi " + name ;
// // // // // // // // // // // // // // // // };
// // // // // // // // // // // // // // // // console.log(sayHello("Alireza"));

// // // // // // // // // // // // // // // let sayHello = name => " Hi " + name ;

// // // // // // // // // // // // // // // console.log(sayHello ("Alireza"));


// // // // // // // // // // // // // // // function checkGrade(score){
// // // // // // // // // // // // // // //     if (score >= 50){
// // // // // // // // // // // // // // //         return "Succees" ;
// // // // // // // // // // // // // // //     }else{
// // // // // // // // // // // // // // //         return "Failed"
// // // // // // // // // // // // // // //     }
// // // // // // // // // // // // // // // }

// // // // // // // // // // // // // // // let result1 = checkGrade(75) ; 
// // // // // // // // // // // // // // // console.log(result1);

// // // // // // // // // // // // // // // let result2 = checkGrade(40) ; 
// // // // // // // // // // // // // // // console.log(result2);

// // // // // // // // // // // // // // // let checkGrade = (score) =>{
// // // // // // // // // // // // // // //     if (score >= 75){
// // // // // // // // // // // // // // //          return "Succees"
// // // // // // // // // // // // // // //     }else{
// // // // // // // // // // // // // // //         return "Failed"
// // // // // // // // // // // // // // //     }
       
// // // // // // // // // // // // // // // }
// // // // // // // // // // // // // // // console.log(checkGrade(40));

// // // // // // // // // // // // // // // function quad (a,b) {
// // // // // // // // // // // // // // //     return a*b
// // // // // // // // // // // // // // // }
// // // // // // // // // // // // // // // let size = quad(5,4)
// // // // // // // // // // // // // // // console.log(size);

// // // // // // // // // // // // // // let quad = (a,b) => {
// // // // // // // // // // // // // // return a*b
// // // // // // // // // // // // // // }
// // // // // // // // // // // // // // console.log(quad(5,4));

    
// // // // // // // // // // // // // let listNumber = ["Ali" , "Sami" , "Mari" , "Mali"]
// // // // // // // // // // // // // console.log(listNumber[0]);
// // // // // // // // // // // // // listNumber.push("Mohammad")
// // // // // // // // // // // // // console.log(listNumber);
// // // // // // // // // // // // // listNumber.pop()
// // // // // // // // // // // // // console.log(listNumber);
// // // // // // // // // // // // // listNumber.unshift("ferry")
// // // // // // // // // // // // // console.log(listNumber);
// // // // // // // // // // // // // listNumber.shift()
// // // // // // // // // // // // // console.log(listNumber);
// // // // // // // // // // // // // console.log(listNumber.includes("Sara"));
// // // // // // // // // // // // // console.log(listNumber.indexOf("Ali"));

// // // // // // // // // // // // let listNumber = [10,20,35,65,80,95] ; 
// // // // // // // // // // // // listNumber.forEach(listNumber =>{
// // // // // // // // // // // //     console.log("نمرات دانش آموزان : " + listNumber);
    
// // // // // // // // // // // // })

// // // // // // // // // // // let ages = [ 10 , 12 , 15 , 18 , 22 , 27 , 32] ; 
// // // // // // // // // // // let adults = ages.filter(ages => ages >= 18)
// // // // // // // // // // // console.log(adults);

// // // // // // // // // // let Norm = [5,10,17,35,65,75,80,95,100] ; 
// // // // // // // // // // let Best = Norm.filter(Norm=> Norm >=65)
// // // // // // // // // // console.log(Best);


// // // // // // // // // // let numbers = [1,2,3,4,5];
// // // // // // // // // // let double = numbers.map(numbers => numbers*2)
// // // // // // // // // // console.log(double);

// // // // // // // // // let name = ["amir" , "ali" , "mohammad"] ; 
// // // // // // // // // let plusName = name.map(name => name + "Sam")
// // // // // // // // // console.log(plusName);

// // // // // // // // let prices = [100 , 250 , 50 , 500];
// // // // // // // // let highPrices = prices.filter(price=> price >=100 ) ; 
// // // // // // // // console.log(highPrices);

// // // // // // // let car = {
// // // // // // //     brand : "Toyota" ,
// // // // // // //     model : "LandCruiser",
// // // // // // //     year : 2024 ,
// // // // // // //     Hybrid : false
// // // // // // // }
// // // // // // // console.log(car);

// // // // // // // console.log(car.brand);
// // // // // // // console.log(car.year);
// // // // // // // car.year = 2026 ;
// // // // // // // console.log(car.year);
// // // // // // // car.color = "orange" ;
// // // // // // // console.log(car.color);
// // // // // // // console.log(car);

// // // // // // let student = {
// // // // // //     name : "علیرضا" ,
// // // // // //     field : "مدیریت بازرگانی" ,
// // // // // //     term : "ترم 3" , 
// // // // // //     isActive : true
// // // // // // }
// // // // // // console.log(student.field);

// // // // // let courses = [ 

// // // // //     {
// // // // //         Title : "اصول حسابداری" ,
// // // // //         units : 4 ,
// // // // //         passed : false
// // // // //     } , 
// // // // //     {
// // // // //         Title : "مبانی مدیریت" ,
// // // // //         units : 6 ,
// // // // //         passed : true
// // // // //     }


// // // // // ]
// // // // // console.log(courses[1].Title);

// // // // let changeName = document.getElementById("my-text") ; 
// // // // btn.addEventListener("click" , () => {
// // // // changeName.textContent = "علیرضا نقدی"
// // // // changeName.style.color = "blue"
// // // // }
// // // // )

// // // // document.write("Start...") ; 
// // // // setTimeout(() => {
// // // //     document.write("The End")
// // // // }, 3000);

// // // // console.log("Start...");
// // // // setTimeout(()=>{
// // // //     console.log("The End");
    
// // // // },3000)

// // // // let number = 1;
// // // // let timerId = setInterval(()=>{
// // // //     console.log("number : " + number);
// // // //     number++
// // // //     if(number >5){
// // // //         clearInterval(timerId)
// // // //         console.log("Finished");
        
// // // //     }
// // // // },1000)
// // // // let number = 2 ; 
// // // // let timerId = setInterval(() =>{
// // // //     console.log("number : " + number);
// // // //     number+=2
// // // //     if(number>10){
// // // //         clearInterval(timerId)
// // // //         console.log("Timer Finished");
        
// // // //     }
// // // // },1000)


// // // setTimeout(() =>{
// // //     console.log("...سیستم با موفقیت بارگذاری شد");
// // // },2000)

// // localStorage.setItem("username" , "Alireza")

// // let savedName = localStorage.getItem("username")
// // console.log(savedName);
// // localStorage.removeItem("username")
// // localStorage.clear()

// //  localStorage.setItem("theme" , "Dark");
// //  let color = localStorage.getItem("theme")
// //  console.log(color);
 
// // fetch("https://jsonplaceholder.typicode.com/users").then(
// //     response => response.json()
// // ).then(
// //     data => console.log(data)
// // )

// // async function getData() {
// //     try{
// //         let response = await fetch("https://jsonplaceholder.typicode.com/users");
// //         let data = await response.json();
// //         console.log("Success :" , data);
        
// //     }
// //     catch(error){
// //         console.log("Failed :" , error);
        
// //     }
// // }
// // getData()
// // async function getData() {
// //     try{
// //          let response = await  fetch("https://jsonplaceholder.typicode.com/users") ;
// //          let data = await response.json() ; 
// //         console.log("Success :" , data);
    
// // }
// // catch(error){
// //     console.log("Failed" , error);
    
// // }
// //     }
// //     getData();

// //    let user = document.getElementById("user-list")
// //    let btn = document.getElementById("load-btn")
// //    btn.addEventListener("click" , async () =>{
// //        try{
// //         let response = await fetch("https://jsonplaceholder.typicode.com/users") ;
// //         let data = await response.json();
// //        user.innerHTML="";
// //         data.forEach(person =>{
// //             let li = document.createElement("li") ;
// //             li.textContent = person.name ;
// //             user.appendChild(li);
// //         });
// //         console.log("Success" , data);
        
        
// //     }catch(error){
// //         console.log("Failed" , error);
        
// //     }
// // }
// // )

// // let user = document.getElementById("user-list")
// // let btn = document.getElementById("load-btn")
// // btn.addEventListener("click" , async () =>{
// //     try{
// //     let response = await fetch("https://jsonplaceholder.typicode.com/users") ;
// //     let data = await response.json();
// //     user.innerHTML="" ;
// //         data.forEach(person =>{
// //             let li = document.createElement("li") ; 
// //             li.textContent = person.name ;
// //             user.appendChild(li);
            
// //         });
// //         console.log("Success" , data);
        

// //     }catch(error){
// //         console.log("Failed" , error);
        
// //     }
  
// // })
// // let search = document.getElementById("search-input")
// // search.addEventListener("input" , (event) =>{
// //     let searchText = event.target.value ;
// //     console.log("Search Text :" , searchText);
    
// // })

// let user = document.getElementById("user-list") ;
// let btn = document.getElementById("load-btn") ;
// let search = document.getElementById("search-input") ;

// let allUsers = [] ;

// btn.addEventListener("click" , async () =>{

//     try{
//         let response = await fetch("https://jsonplaceholder.typicode.com/users") ;
//         allUsers = await response.json() ;
//         displayUsers(allUsers);
//     }catch(error){
//         console.log("Failed" , error);
        
//     }
// })
// function displayUsers(usersArray){
//     user.innerHTML = "" ;
//     usersArray.forEach(person =>{
//         let li = document.createElement("li");
//         li.textContent= person.name ;
//         user.appendChild(li)
//     })
// }
// search.addEventListener("input" , (event) => {
// let searchText = event.target.value.toLowerCase();

// let filteredUsers = allUsers.filter(person =>{
//     return person.name.toLowerCase().includes(searchText);
// })
//     displayUsers(filteredUsers)
// })


// المنت‌های صفحه رو می‌گیریم
const albumsListEl = document.getElementById('albums-list');
const photosGridEl = document.getElementById('photos-grid');

// ۱. تابع برای گرفتن و نمایش آلبوم‌ها
async function fetchAlbums() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/albums');
        let albums = await response.json();

        // حلقه می‌زنیم روی آلبوم‌ها و اونها رو به صفحه اضافه می‌کنیم
        albums.forEach(album => {
            let li = document.createElement('li');
            li.textContent = album.title;
            li.dataset.id = album.id; // ذخیره کردن ID آلبوم روی المان

            // وقتی روی هر آلبوم کلیک شد، عکس‌هاش رو بیار
            li.addEventListener('click', () => {
                fetchPhotosByAlbumId(album.id);
            });

            albumsListEl.appendChild(li);
        });
    } catch (error) {
        console.error('خطا در دریافت آلبوم‌ها:', error);
    }
}

// اجرای تابع در شروع کار
fetchAlbums();

// ۲. تابع برای گرفتن عکس‌ها بر اساس ID آلبوم
async function fetchPhotosByAlbumId(albumId) {
    try {
        photosGridEl.innerHTML = 'در حال بارگذاری عکس‌ها...';

        let response = await fetch('https://jsonplaceholder.typicode.com/photos');
        let photos = await response.json();

        // فیلتر کردن عکس‌ها بر اساس albumId مطابقت داده شده با آلبوم انتخابی
        let filteredPhotos = photos.filter(photo => photo.albumId === albumId);

        // پاک کردن محتوای قبلی گالری
        photosGridEl.innerHTML = '';

        // نمایش عکس‌ها در صفحه
        filteredPhotos.forEach(photo => {
            let photoCard = document.createElement('div');
            photoCard.classList.add('photo-card');

            let img = document.createElement('img');
            img.src = photo.thumbnailUrl; // استفاده از تصویر بندانگشتی یا url اصلی
            img.alt = photo.title;

            let title = document.createElement('p');
            title.textContent = photo.title;

            photoCard.appendChild(img);
            photoCard.appendChild(title);
            photosGridEl.appendChild(photoCard);
        });

    } catch (error) {
        console.error('خطا در دریافت عکس‌ها:', error);
    }
}