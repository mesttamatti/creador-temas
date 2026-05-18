var colorElegido = null;
var palabrasElegidas = [];
var cambiarColor = true;
var cambiarPalabras = true;
var cambiarCantPalabras = true;

function popup(texto) {
    const aviso = document.createElement("div");
    aviso.textContent = texto;

    aviso.style.position = "fixed";
    aviso.style.bottom = "20px";
    aviso.style.right = "20px";
    aviso.style.padding = "10px 15px";
    aviso.style.background = "white";
    aviso.style.color = "black";
    aviso.style.borderRadius = "8px";
    aviso.style.border = "2px black";
    aviso.style.zIndex = "9999";
    aviso.style.opacity = "0.9";

    document.body.appendChild(aviso);

    setTimeout(() => {
        aviso.remove();
    }, 2500);
}

function limpiarKeywords(){
  if(cambiarCantPalabras) document.querySelector("#cantidad").value = "";
  palabrasElegidas =[];
  cambiarPalabras = true;
  document.querySelectorAll(".key-select p").forEach(p => {
p.style.fontWeight = "normal";

})}

// ColorWheel Card



document.querySelectorAll(".colorwheel div").forEach(div => {
    div.addEventListener("click", function () {

        if (this.style.border === "3px solid black") {
            this.style.border = "none";
            colorElegido = null;
            cambiarColor = true;
            eliminarParrafo("mensaje-color");

        } else {

            document.querySelectorAll(".colorwheel div").forEach(item => {
                item.style.border = "none";
            });

            this.style.border = "3px solid black";
            colorElegido = parseInt(this.id.replace(/\D/g, ""));
            cambiarColor = false;
            agregarParrafo("El color seleccionado será el Protagonista", "mensaje-color", "paleta");
        }

    });

 
});

  document.querySelectorAll(".colorwheel div").forEach(div => {
    div.addEventListener("dblclick", function () {
    navigator.clipboard.writeText(this.title);
    popup("Se copió el codigo Hexadecimal de color");
});
});

//Keywords Card

function agregarKeywords(keys){
let grupoKeys = parseInt(keys.id.replace(/\D/g, ""));
if(!palabrasElegidas.includes(grupoKeys)){
  palabrasElegidas.push(grupoKeys);
}
cambiarPalabras = false;
}

function eliminarKeywords(keys){
let grupoKeys = parseInt(keys.id.replace(/\D/g, ""));

const index = palabrasElegidas.indexOf(grupoKeys);
if(index !== -1){
  palabrasElegidas.splice(index, 1);
}

if(palabrasElegidas.length == 0) cambiarPalabras = true;
}

document.querySelector("#cantidad").addEventListener("change", (e) =>{
  let cantidad = parseInt(e.target.value);
  if( cantidad >5){
    popup("Cantidad de Keywords debe ser hasta 5");
e.target.value = "5";
  } else if(cantidad <1){
    e.target.value = null;
  }
  if(e.target.value === ""){
    cambiarCantPalabras = true;
  } else {
    cambiarCantPalabras = false;
  }
});

document.querySelectorAll(".key-select p").forEach(p => {  
    p.addEventListener("click", function () {   
           const pesoActual = window.getComputedStyle(this).fontWeight;
           if(pesoActual >= 600){
            this.style.fontWeight = "normal";
            eliminarKeywords(this);
           } else {

            if(palabrasElegidas.length==5){
                popup("Se puede Seleccionar hasta 5 Categorias");
                return;
            } 
                this.style.fontWeight = "bold";
                agregarKeywords(this);
            }
 
           });
          });
                    
                    

document.querySelector(".limpiar").addEventListener("click", () => {
 limpiarKeywords();
  });
                



//Logica Card Result



document.querySelector(".generate").addEventListener("click", () => {

  if(colorElegido == null){
  colorElegido = Randomizer(12) +1;
}

let cantidadPalabras= document.querySelector("#cantidad").value;
if(cantidadPalabras === ""){
  cantidadPalabras = Randomizer(5) +1;
}




if(palabrasElegidas.length === 0){
  let categorias =[];
  let contador = Randomizer(5) +1;
  let catSorteada;

  while(contador >0){ 
    do{catSorteada = Randomizer(8) +1;
    }while(categorias.includes(catSorteada));
    categorias.push(catSorteada); 
    contador--;
  }

palabrasElegidas = categorias;
}

popup("Generando nuevo tema 🎨✨ ");
mostrarResultado(colorElegido, cantidadPalabras, palabrasElegidas);
if(cambiarColor) colorElegido = null;
if(cambiarPalabras) limpiarKeywords();


});







