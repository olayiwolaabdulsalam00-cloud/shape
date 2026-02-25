let cartquantity = Number(localStorage.getItem(`setStore`))||0;
function mary(){
    cartquantity++;
    document.getElementById(`odo`).innerText=cartquantity;
    localStorage.setItem(`setStore`,cartquantity)
}
document.getElementById(`odo`).innerText=localStorage.getItem(`setStore`)

function evo(){
    document.getElementById(`clan`).style.display=`none`
    document.getElementById(`guild`).style.display=`block`
    document.getElementById(`pain`).style.display=`block`
}
function ramadan(){
    document.getElementById(`clan`).style.display=`block`;
    document.getElementById(`guild`).style.display=`none`
     document.getElementById(`pain`).style.display=`none`
}