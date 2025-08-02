/*Utiliza el siguiente arreglo*/

const unorderedList=document.querySelector("#unorderedList")

const escalaMayorDeDo= [
    "Do",
    "Re",
    "Mi",
    "Fa",
    "Sol",
    "La",
    "Si",
]

let template = ""


for(el of escalaMayorDeDo){
    template += `<li>${el}</li>`

}

//console.log(template)

unorderedList.innerHTML=template