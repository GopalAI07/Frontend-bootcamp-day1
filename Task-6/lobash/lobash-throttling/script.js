let normalcount=0
let throttledcount=0

const normalCountE1=document.getElementById("normalCount")
const throttledcountE1=document.getElementById("throttledCount")
const scrollPosE1=document.getElementById("scrollpos")

window.addEventListener("scroll",function(){
    normalcount++
    normalCountE1.textContent=normalcount
    scrollPosE1.textContent=math.round(window.scrollY)
})

const throttledScroll=_.throttle(function(){
    throttledcount++
    throttledcountE1.textContent=throttledcount
},1000)

window.addEventListener("scroll",throttledScroll)