let scor1 = document.getElementById("scor1" )
let home = 0;
scor1.textContent = home

let scor2= document.getElementById("scor2" )
let guest = 0;
scor2.textContent = guest



//home functions
function addscor1(){
    home += 1
    scor1.textContent = home

}
function addscor2(){
    home += 2
    scor1.textContent = home

}
function addscor3(){
    home += 3
    scor1.textContent = home
}
//guest functions
function addscor4(){
    guest += 1
    scor2.textContent = guest

}
function addscor5(){
    guest += 2
    scor2.textContent = guest

}
function addscor6(){
    guest += 3
    scor2.textContent = guest
}
function reset(){
    home = 0
    scor1.textContent = home
    let guest = 0;
    scor2.textContent = guest
}
