
function sumar(){

    //Declarar las variables
    const n1 = parseFloat(document.getElementById('n1').value) || 0;
    const n2 = parseFloat(document.getElementById('n2').value) || 0;
    
    const suma=n1+n2;

    document.getElementById('btnsumar').style.background= 'red';

    //MOstrar resultado en input con .value
    document.getElementById('resultado1').value=suma;

    //Mostrar resultado en etiqueta. .innerText
    document.getElementById('resultado2').innerText= (`Total: ${suma}`);

    //inerHTML
    document.getElementById('resultado3').innerHTML=(`<h4>Total:${suma} </h4>`);

    // alerta ventana emergente 
    alert("El resultado de la suma es:"+ suma )



}

function dividir(){

    //Declarar las variables
    const n1 = parseFloat(document.getElementById('n1').value) || 0;
    const n2 = parseFloat(document.getElementById('n2').value) || 0;

    // Evitar división por cero
    if (n2 === 0) {
        alert('No se puede dividir por 0');
        if (document.getElementById('resultado1')) document.getElementById('resultado1').value = 'Error';
        return;
    }

    const dividir3 = n1 / n2;

    if (document.getElementById('resultado1')) document.getElementById('resultado1').value = dividir3;

    const btnDiv = document.getElementById('dividir3');
    if (btnDiv) btnDiv.style.background = 'blue';
}
function restar(){

    //Declarar las variables
    const n1=parseInt(document.getElementById('n1').value);
    const n2 =parseInt(document.getElementById('n2').value);

    const resta=n1-n2;  

    document.getElementById('resultado1').value=resta;

    //mostrar resultado en etiqueta.
    document.getElementById('resultado2').innerText=`Resta: ${resta}`;

    //innerhtml

    document.getElementById('resultado3').innerHTML = `<h4>Resta: ${resta}</h4>`;
    
    //alerta ventana emergente

    alert("El resultado de la resta es "+resta);
}   

function multiplicacion(){      

    //Declarar las variables
    const n1=parseInt(document.getElementById('n1').value);
    const n2 =parseInt(document.getElementById('n2').value);    

    const multiplicacion=n1*n2;

    document.getElementById('resultado1').value=multiplicacion;

    //mostrar resultado en etiqueta.
    document.getElementById('resultado2').innerText=`Multiplicación: ${multiplicacion}`;

    //innerhtml

    document.getElementById('resultado3').innerHTML = `<h4>Multiplicación: ${multiplicacion}</h4>`;
    
    //alerta ventana emergente

    alert("El resultado de la multiplicación es "+multiplicacion);
}


function calcularEDad(){
const fechaNacimiento = new Date(document.getElementById('fechaNacimiento').value);
const fechaActual = new Date();

//calcular la edad 

let edad = fechaActual.getFullYear()-fechaNacimiento.getFullYear();

if (fechaActual.getMonth() < fechaNacimiento.getMonth() ||
fechaActual.getMonth() === fechaNacimiento.getMonth() &&
fechaActual.getDate() < fechaNacimiento.getDate()) 
{
    edad--;
}

// MOstrar el resultado
document.getElementById('rektadoEdad').value = edad;
}

function calcularVenta(){
    // lectura segura de inputs
    let valor = parseFloat(document.getElementById('valor')?.value) || 0;
    let cantidad = parseInt(document.getElementById('cantidad')?.value) || 0;

    // calcular subtotal y asignar descuento por tramos automático
    let subtotal = valor * cantidad;
    let descuentoPorc = 0;
    if (subtotal >= 350000) {
        descuentoPorc = 22;
    } else if (subtotal >= 200000) {
        descuentoPorc = 15;
    } else if (subtotal >= 100000) {
        descuentoPorc = 10;
    } else {
        descuentoPorc = 0;
    }

    let descuentoMonto = subtotal * (descuentoPorc / 100);
    let taxable = subtotal - descuentoMonto;
    let iva = taxable * 0.19;
    let total = taxable + iva;

    // actualizar DOM si existen los elementos
    if (document.getElementById('subtotal')) document.getElementById('subtotal').value = subtotal.toLocaleString();
    // si hay un input de descuento, mostrar el porcentaje aplicado
    const descuentoEl = document.getElementById('descuento');
    if (descuentoEl) descuentoEl.value = descuentoPorc;
    if (document.getElementById('iva')) document.getElementById('iva').value = iva.toFixed(2);
    if (document.getElementById('total')) document.getElementById('total').value = total.toFixed(2);
}

function calcularVenta2(){
    let producto=document.getElementById('nombre').value;
    let cantidad=parseInt(document.getElementById('cantidad').value);
    let valor=parseFloat(document.getElementById('valor').value);

    if (producto == "") {
        alert("INgrese un producto");
        document.getElementById ('nombre').style.borderColor = 'red';
    } else {
        document.getElementById ('nombre').style.borderColor = '';
    }



    document.getElementById('resultado').style.display='block';

    // crear variable subtotal
    subtotal=cantidad*valor;
    iva=subtotal*0.19;

    document.getElementById('subtotal').value = subtotal.toLocaleString();
    document.getElementById('iva').value = iva.toLocaleString();

    let descuento=0;
    if (subtotal>=350000){
        descuento=subtotal*0.22;
    } else if (subtotal>=200000){
        descuento=subtotal*0.15;
    }

    else if(subtotal>=100000){
        descuento=subtotal*0.10;
    }
    else{
        descuento=0;
    }


    document.getElementById('descuento').value=descuento.toLocaleString();
  
    let total=(subtotal-descuento)+iva;
    document.getElementById('total').value=total.toLocaleString();



}

function venta3(){
    let producto=document.getElementById('nombre').value;
    let cantidad=parseInt(document.getElementById('cantidad').value);
    let valor=parseFloat(document.getElementById('valor').value);

    let subtotal=cantidad*valor;
    let iva=subtotal*0.19;
    let descuento=0;

    if (subtotal>=350000){
        descuento=subtotal*0.22;
    } else if (subtotal>=200000){
        descuento=subtotal*0.15;
    }
    else if(subtotal>=100000){
        descuento=subtotal*0.10;
    }
    else{
        descuento=0;
    }
    if(producto.toLowerCase()=="huevo"){
        iva=0;
    }
        


    document.getElementById('descuento').innerText=descuento.toLocaleString();
  
    let total=(subtotal-descuento)+iva;
    document.getElementById('total').innerText=total.toLocaleString();
    document.getElementById('subtotal').innerText=subtotal.toLocaleString();
    document.getElementById('descuento').innerText=descuento.toLocaleString();
    document.getElementById('iva').innerText=iva.toLocaleString();


}



