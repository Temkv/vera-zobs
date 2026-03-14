const hero = document.querySelector(".hero-bg")

document.addEventListener("mousemove",(e)=>{

let x = e.clientX / window.innerWidth
let y = e.clientY / window.innerHeight

hero.style.transform = `
translate(-${x*20}px, -${y*20}px)
scale(1.05)
`

})


