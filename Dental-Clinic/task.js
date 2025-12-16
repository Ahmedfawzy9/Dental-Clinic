let x =1
$(".row").click(function(){
x++
if(x%2==0)
{
    $(".none").show();
    $(".row").css({"margin-top":"0.5%"})
}else{
    $(".none").css({"display":"none"})
    $(".row").css({"margin-top":"15%"})
}
})
$(window).scroll(function(){
    let x = $(window).scrollTop();
    console.log(scroll)
})



$(window).scroll(function(){
    let y = $(window).scrollTop();
    if(y>=450){
     $(".sis1").slideDown(3000);
     $(".sis2").slideDown(3000);
    }
})
$(window).scroll(function(){
    let z = $(window).scrollTop();
    if(z>=700){
          $(".son").css({ "transform":"translate(0px)", "opacity": "1"})
          $(".img").css({ "transform":"translate(0px)", "opacity": "1"})   
    }
})
$(window).scroll(function(){
    let z = $(window).scrollTop();
    if(z>=2000){
          $(".a").css({ "transform":"translate(0px)", "opacity": "1"})
          $(".b").css({ "transform":"translate(0px)", "opacity": "1"})   
          $(".c").css({ "transform":"translate(0px)", "opacity": "1"})   
          $(".d").css({ "transform":"translate(0px)", "opacity": "1"})   
    }
})
