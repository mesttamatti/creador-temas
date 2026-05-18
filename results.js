
//Funciones basicas
//Genera entre 0 y max-1
function Randomizer(max){
    return Math.floor(Math.random() * max);
}

//Mueve el indice desde el dado hasta el cambio
function moverIndice(indexActual, cambio) {
    return ((indexActual - 1 + cambio) % 12 + 12) % 12 + 1;
}

function sortearDentroArray(array){
return array[Math.floor(Math.random() * array.length)];
}

function seRepiteItem(array, item){
    return array.includes(item);
}


function agregarHijo(selectorID, hijo){
    const padre = document.querySelector(selectorID);
    if(padre) padre.appendChild(hijo);
}

function agregarParrafo(texto, hijoID, selectorID) {
    eliminarParrafo(hijoID);

    const p = document.createElement("p");
    p.innerHTML = texto;
    p.id = hijoID;

    agregarHijo("#" + selectorID, p);
}

function eliminarParrafo(hijoID) {
    const p = document.querySelector("#" + hijoID);
    if (p) p.remove();
}

//Funciones Keywords

const categorias = {
  //naturalezaYElementos
   cat1: [
    "Flores", "Rosa", "Jade", "Esmeralda", "Mariposa", "Ramo", "Árbol", 
    "Hueso", "Hojas", "Nieve", "Rocoso", "Tierra", "Oceano", "Viento", 
    "Lluvia", "Sol", "Luna", "Cielo"
  ],

//emocionesYEstados 
 cat2: [
    "Esperanza", "Apasionado", "Desigual", "Soledad", "Desconcertado", 
    "Inocente", "Sereno", "Tímido", "Curioso", "Poder", "Fe", "Tristeza"
  ],

  //musicaYSonido
  cat3: [
    "Melodía", "Armonico", "Repique", "Musical", "Nota", "Cometa", "Sonido"
  ],

  //formasYObjetos
  cat4: [
    "Estrella", "Estatuas", "Miniatura", "Diadema", "Colgante", "Joya", 
    "Roto", "Vidrio", "Ojo", "Gema", "Llave", "Farol", "Plata", "Platino"
  ],

  //fantasiaYMisterio
  cat5: [
    "Espíritu", "Ilusión", "Enmascarado", "Espejo", "Mago", "Fantasía", 
    "Encantado", "Hada", "Duende", "Encanto", "Sombra", "Ensoñado"
  ],

  //climaYTiempo
  cat6: [
    "Invierno", "Nublado", "Primavera", "Tormentoso", "Verano", "Otoño", 
    "Ventoso", "Lluvia"
  ],

  //historiaYCultura
  cat7: [
    "Gobernador", "Historia", "Medieval", "Revolucionario", "Histórico", 
    "Coronación", "Odisea", "Biblioteca", "Pirata", "Capitán", "Rebelde", 
    "Mecanico", "Reloj", "Tesoro", "Regalía"
  ],

  //animalesYCriaturas
  cat8: [
    "Araña", "Dragón", "Libélula", "Pescado", "Ángel", "Lobo"
  ]
};

function selectorKeywords(cantidad, categoriaElegidas){
    let cantidadASeleccionar = cantidad;
    let categoriasSeleccionadas = categoriaElegidas;

    let categoriasUsadas = [];
    let keywordsSorteadas =[];

    let catSorteada;
    let wordSorteada;

    let suficienteCategorias =false;
    if((categoriasSeleccionadas.length * 2) >= cantidadASeleccionar){ suficienteCategorias = true;}
    
while(cantidadASeleccionar > 0){
catSorteada = sortearDentroArray(categoriasSeleccionadas);


if(suficienteCategorias && categoriasUsadas.length >2 && categoriasUsadas.includes(catSorteada) && categoriasUsadas.filter(valor => valor === catSorteada).length > 2){
    categoriasSeleccionadas.splice(categoriasSeleccionadas.indexOf(catSorteada), 1);
    catSorteada = sortearDentroArray(categoriasSeleccionadas);
}

categoriasUsadas.push(catSorteada);

switch (catSorteada) {
    case 1:  
do{
    wordSorteada = sortearDentroArray(categorias.cat1)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;

    case 2:
        do{
    wordSorteada = sortearDentroArray(categorias.cat2)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;
    
    case 3:
        do{
    wordSorteada = sortearDentroArray(categorias.cat3)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;
    
    case 4:
        do{
    wordSorteada = sortearDentroArray(categorias.cat4)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;

    case 5:
        do{
    wordSorteada = sortearDentroArray(categorias.cat5)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;
    
    case 6:
        do{
    wordSorteada = sortearDentroArray(categorias.cat6)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;
    
    case 7:
        do{
    wordSorteada = sortearDentroArray(categorias.cat7)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;

    case 8:
        do{
   wordSorteada = sortearDentroArray(categorias.cat8)
} while(seRepiteItem(keywordsSorteadas, wordSorteada));
keywordsSorteadas.push(wordSorteada);
        break;

}

cantidadASeleccionar --;

}
return keywordsSorteadas;
}


//Funciones Colores
let hexColores=["#F03224", "#A71E48", "#7C3696", "#463291", "#3E5EAB", "#1495CF", "#62B146", "#D0DD36", "#F2EB3A", "#F8BD17", "#F99B1F", "#F05424"];

//Devuelve la combinacion para extraer del array de Colores[12]  
function colorCompanion(colorElegido){
let colorsPicked =[];


switch (Randomizer(5)){
case 0:
//“Blanco y Negro” (== -1)
colorsPicked.push(-1);
break;

case 1:
//“Monocromatico” (== 0)
break;

case 2:
//“Complementario” (.lenght == 1)
colorsPicked.push(hexColores[moverIndice(colorElegido, 6)-1]);
break;

case 3:
//“Cruz/Tetradico” (.lenght == 3)
for(let i=1;i<4;i++){
let nextColor = hexColores[moverIndice(colorElegido, (3*i))-1];
colorsPicked.push(nextColor);
}
break;

case 4:
//“Dos analogos al Complementario” (.lenght == 2)
let comp = moverIndice(colorElegido, 6);
let option =Math.round(Math.random());
if(option == 1 ){
colorsPicked.push(hexColores[moverIndice(comp, 1)-1]);
colorsPicked.push(hexColores[moverIndice(comp, 2)-1]);
} else{
colorsPicked.push(hexColores[moverIndice(comp, -1)-1]);
colorsPicked.push(hexColores[moverIndice(comp, -2)-1]);
}
break;
}
return colorsPicked;
}

//Ensambladores de Resultado

function dibujarColor(tamanio, color){

    const div = document.createElement("div");
    div.style.backgroundColor = color;

    tamanio? div.className = "color-main" : div.className = "color-secondary";
return div;
}

function agregarColoresAlDoc(colorElegido, colorsPicked, selectorID){

if(colorsPicked.length == 1 && colorsPicked[0] == -1){
if(Randomizer(2)){
           agregarHijo(selectorID, dibujarColor(true, "white"));
            agregarHijo(selectorID, dibujarColor(false, "black"));
           
        } else{ 
            agregarHijo(selectorID, dibujarColor(true, "black"));
            agregarHijo(selectorID, dibujarColor(false, "white"));
        }
        
        return;
}

switch (colorsPicked.length) {

        case 0:
        agregarHijo(selectorID, dibujarColor(true, hexColores[colorElegido-1]));

        break;

        case 1:
        agregarHijo(selectorID, dibujarColor(true, hexColores[colorElegido-1]));
        agregarHijo(selectorID, dibujarColor(false, colorsPicked[0]));
        
        break;

        case 2:
        agregarHijo(selectorID, dibujarColor(true, hexColores[colorElegido-1]));
        
        colorsPicked.forEach(item => {
            agregarHijo(selectorID, dibujarColor(false, item));
        });

        break;

        case 3:
        agregarHijo(selectorID, dibujarColor(true, hexColores[colorElegido-1]));

        colorsPicked.forEach(item => {
            agregarHijo(selectorID, dibujarColor(false, item));
        });

        break;
}

    
}

function agregarChipsAlDoc(keyword, selectorID){
     keyword.forEach(palabra => {
        const btn = document.createElement("button");
        btn.className = "chip";
        btn.textContent = palabra;
 agregarHijo(selectorID, btn);
     });
}

function descripcionResultado(coloresElegidos, cantPalabras){
    let tipoSet = "";
    if(coloresElegidos.length == 1 && coloresElegidos[0] == -1){
tipoSet = "Blanco y Negro";
    }else{
    switch (coloresElegidos.length){
        case 0:
        tipoSet = "Monocromatico";
        break;

        case 1:
        tipoSet = "Complementario";
        break;

        case 2:
        tipoSet = "Dos analogos al Complementario";
        break;

        case 3:
        tipoSet = "Tetradico";
        break;
    }
    }
    

    let texto1 = "Te ha tocado un Set de colores: <b>" + tipoSet + "</b> del cual el <b>Primero debe ser el Protagonista.</b>";
    let texto2 = "Has escogido obtener <b>" + cantPalabras + " palabras a trabajar</b>, si haces click en ellas te llevará a Google para obtener más inspiracion.";

    agregarParrafo(texto1, "result-mensaje1", "resultadoPaleta");
    agregarParrafo(texto2, "result-mensaje2", "resultadoPaleta");
    
}

function limpiarResultado(){
     const contenedor = document.querySelector("#resultado");

    if(contenedor){
        contenedor.innerHTML = "";
    }
}


//Funcion final

function mostrarResultado(colorElegido, cantidadPalabras, categoriasElegidas){
    limpiarResultado();

    let colores = colorCompanion(colorElegido);

    
    const div1 = document.createElement("div");
    div1.className = "palette alineacion columna";
    div1.id = "resultadoPaleta";
    div1.style.flexBasis = "50%";
    div1.style.marginLeft ="16px"
    agregarHijo("#resultado", div1);

const h4 = document.createElement("h4");
    h4.textContent = "Resultado";
    h4.style.justifyItems = "center";
    h4.style.marginBlockStart = "unset";
    agregarHijo("#resultadoPaleta", h4);

    
    const div2 = document.createElement("div");
    div2.className = "keywords alineacion columna";
    div2.id = "resultadoKeywords";
    div2.style.flexBasis = "50%";
    agregarHijo("#resultado", div2);

const div3 = document.createElement("div");
    div3.className = "alineacion fila";
    div3.id = "circulos";
    div3.style.justifyContent = "left";
    div3.style.alignItems = "flex-end";
    agregarHijo("#resultadoPaleta", div3); 


agregarColoresAlDoc(colorElegido, colores,"#circulos");
descripcionResultado(colores, cantidadPalabras);

agregarChipsAlDoc(selectorKeywords(cantidadPalabras, categoriasElegidas), "#resultadoKeywords");
    
document.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", function () {
        const keyword = this.textContent;
        const url = "https://www.google.com/search?q=" + encodeURIComponent(keyword) + "+definición";
        window.open(url, "_blank", "noopener,noreferrer");
        //window.location.href = url;
    });
});
 

}


