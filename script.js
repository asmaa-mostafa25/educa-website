let  menubtn=document.querySelector(`#menu-btn`);
let navarbar=document.querySelector(`header  .flex .navbar`)

menubtn.onclick=()=>{
    menubtn.classList.toggle('fa-times')
    navarbar.classList.toggle('active')
}


  var swiper = new Swiper(".course-slider", {
     spaceBetween: 20,
     loop:true,
      clickable: true,
      grabCursor:true,


      pagination: {
        el: ".swiper-pagination",
      },
    breakpoints: {
        540: {
          slidesPerView: 1,
       
        },
        768: {
          slidesPerView: 2,
         
        },
        1024: {
          slidesPerView: 3,
        
      },
    },
    });

  var swiper = new Swiper(".teacherslide", {
     spaceBetween: 20,
     loop:true,
      clickable: true,
      grabCursor:true,


      pagination: {
        el: ".swiper-pagination",
      },
    breakpoints: {
        540: {
          slidesPerView: 1,
       
        },
        768: {
          slidesPerView: 2,
         
        },
        1024: {
          slidesPerView: 3,
        
      },
    },
    });
var swiper = new Swiper(".reviews-slider", {
     spaceBetween:40,
     loop:true,
      clickable: true,
      grabCursor:true,


      pagination: {
        el: ".swiper-pagination",
         clickable: true,
      },
    breakpoints: {
        540: {
          slidesPerView: 1,
       
        },
        768: {
          slidesPerView: 2,
         
        },
        1024: {
          slidesPerView: 3,
        
      },
    },
    });
