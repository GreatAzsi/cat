document.body.style.backgroundColor = "gray"
const cat = document.getElementById('cat')
const table = document.getElementById('table')
const catPlace = document.getElementById('catPlace')
const header = document.getElementsByTagName('header')[0]
const main = document.getElementsByTagName('main')[0]
const footer = document.getElementsByTagName('footer')[0]
const height = window.innerHeight
const newMainHeight = height - header.offsetHeight - footer.offsetHeight
main.style.height = newMainHeight + "px"
let catTop = 0
let catLeft = catPlace.offsetWidth / 100 * 34.625
const catSpeed = 10
document.addEventListener('keydown', function(eventArgs){
    if(eventArgs.key == 's'){
        console.log(eventArgs.key);
        const temp = catTop + catSpeed
        if(temp<(table.clientHeight - cat.offsetHeight)){
            catTop += catSpeed
            cat.style.top = catTop +"px"
        }
    }
    else if(eventArgs.key == 'w'){
        console.log(eventArgs.key);
        const temp = catTop - catSpeed
        if(temp> 0){
            catTop -= catSpeed
            cat.style.top = catTop +"px"
        }
    }
    if(eventArgs.key == 'd'){
        console.log(eventArgs.key);
        const temp = (catLeft + cat.offsetWidth) + catSpeed/2
        if(temp<((table.offsetWidth)*2  +6)){
            catLeft += catSpeed /2
            cat.style.left= catLeft +"px"
        }
    }
    else if(eventArgs.key == 'a'){
        console.log(eventArgs.key);
        const temp = catLeft - catSpeed/2
        if(temp> (table.offsetWidth +15)){
            catLeft -= catSpeed /2
            cat.style.left = catLeft +"px"
        }
}
})
