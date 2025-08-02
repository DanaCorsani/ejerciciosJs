let img1 = document.querySelector('#img1')

let img2 = document.querySelector('#img2')

let img3 = document.querySelector('#img3')

// function agregarBorde(){
//     img1.style.border='2px solid lavander';
// }


img1.addEventListener('click', ()=>{
if(document.querySelector('#img1').style.border=='2px solid blue'){
    document.querySelector('#img1').style.border='0px solid blue'    
}else{
    document.querySelector('#img1').style.border='2px solid blue'
    document.querySelector('#img1').style.padding='10px'
}
})

img2.addEventListener('click',()=>{
    console.log('click', '#img2')
    if(document.querySelector('#img2').style.border=='2px solid red'){
        document.querySelector('#img2').style.border='0px solid red'
    }else{
        document.querySelector('#img2').style.border='2px solid red'
        document.querySelector('#img2').style.padding='10px'
    }
})

img3.addEventListener('click',()=>{
    if(document.querySelector('#img3').style.border=='2px solid pink'){
        document.querySelector('#img3').style.border='0px solid pink'
    }else{
        document.querySelector('#img3').style.border='2px solid pink'
        document.querySelector('#img3').style.padding='10px'
    }
})