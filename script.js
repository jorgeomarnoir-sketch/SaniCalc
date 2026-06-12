// ==========================
// HUMEDAL ARTIFICIAL
// ==========================

function calcularHumedal(){

    let q=parseFloat(document.getElementById("h_q").value);

    let co=parseFloat(document.getElementById("h_co").value);

    let c=parseFloat(document.getElementById("h_c").value);

    let temp=parseFloat(document.getElementById("h_temp").value);

    let h=parseFloat(document.getElementById("h_h").value);

    let material=document.getElementById("h_material").value;

    let ks=0;
    let n=0;

    if(material=="Arena gruesa"){
        ks=550;
        n=0.30;
    }

    if(material=="Arena gravosa"){
        ks=2750;
        n=0.33;
    }

    if(material=="Grava fina"){
        ks=5500;
        n=0.36;
    }

    if(material=="Grava media"){
        ks=30000;
        n=0.38;
    }

    if(material=="Roca gruesa"){
        ks=150000;
        n=0.42;
    }

    let k=0.23*Math.pow(1.06,(temp-20));

    let trh=Math.log(co/c)/k;

    let area=(q*Math.log(co/c))/(k*h*n);

    let ancho=Math.sqrt(area/3);

    let largo=ancho*3;

    document.getElementById("resultado_humedal").innerHTML=

        "Ks = "+ks.toFixed(0)+"<br>"+
        "Porosidad = "+n.toFixed(2)+"<br>"+
        "Kt = "+k.toFixed(3)+" m/día<br>"+
        "TRH = "+trh.toFixed(2)+" días<br>"+
        "Área superficial = "+area.toFixed(2)+" m²<br>"+
        "Ancho = "+ancho.toFixed(2)+" m<br>"+
        "Largo = "+largo.toFixed(2)+" m";
}
// ==========================
// LECHO FILTRANTE
// ==========================
function calcularLecho(){

    let pe=parseFloat(document.getElementById("l_pe").value);

    let dot=parseFloat(document.getElementById("l_dot").value);

    let ch=parseFloat(document.getElementById("l_ch").value);

    let q=pe*dot*0.8/1000;

    let ch_m3=ch/1000;

    let sup=q/ch_m3;

    let lado=Math.sqrt(sup);

    let a2=Math.sqrt(sup/2);
    let l2=2*a2;

    let a3=Math.sqrt(sup/3);
    let l3=3*a3;

    let a4=Math.sqrt(sup/4);
    let l4=4*a4;

    document.getElementById("resultado_lecho").innerHTML=
        "Caudal = "+q.toFixed(2)+" m³/día<br>"+
        "Altura filtrante adoptada = 0.45 m<br>"+
        "Superficie requerida = "+sup.toFixed(2)+" m²<br><br>"+
        "Cuadrado = "+lado.toFixed(2)+" x "+lado.toFixed(2)+" m<br>"+
        "Rectángulo 2:1 = "+l2.toFixed(2)+" x "+a2.toFixed(2)+" m<br>"+
        "Rectángulo 3:1 = "+l3.toFixed(2)+" x "+a3.toFixed(2)+" m<br>"+
        "Rectángulo 4:1 = "+l4.toFixed(2)+" x "+a4.toFixed(2)+" m";
}
// ==========================
// ZANJA FILTRANTE
// ==========================

function calcularZanja(){

    let pe=parseFloat(document.getElementById("z_pe").value);

    let q=parseFloat(document.getElementById("z_q").value);

    let hf=parseFloat(document.getElementById("z_hf").value);

    let ancho=parseFloat(document.getElementById("z_ancho").value);

    let ch=parseFloat(document.getElementById("z_ch").value);

    let ch_m3=ch/1000;

    let sup=(pe*q)/ch_m3;

    let largo=sup/(ancho+(hf*2));

    let c1=largo;

    let texto=
        "Superficie = "+sup.toFixed(2)+" m²<br>"+
        "Largo total = "+largo.toFixed(2)+" m<br><br>"+
        "1 zanja = "+c1.toFixed(2)+" m";

    if(largo>30){

        let c2=(largo-2.5)/2;

        let c3=(largo-5.0)/3;

        let c4=(largo-7.5)/4;

        texto +=
            "<br><br>⚠ Longitud mayor a 30 m<br>"+
            "2 zanjas = "+c2.toFixed(2)+" m<br>"+
            "3 zanjas = "+c3.toFixed(2)+" m<br>"+
            "4 zanjas = "+c4.toFixed(2)+" m";
    }

    document.getElementById("resultado_zanja").innerHTML=texto;
}function mostrar(id){

    document.getElementById("menu").style.display="none";

    let modulos=document.getElementsByClassName("modulo");

    for(let i=0;i<modulos.length;i++){
        modulos[i].style.display="none";
    }

    document.getElementById(id).style.display="block";
}

function volver(){

    let modulos=document.getElementsByClassName("modulo");

    for(let i=0;i<modulos.length;i++){
        modulos[i].style.display="none";
    }

    document.getElementById("menu").style.display="block";
}

// ==========================
// CAUDAL
// ==========================

function calcularCaudal(){

    let dot=parseFloat(document.getElementById("dotacion").value);
    let pe=parseFloat(document.getElementById("pe_caudal").value);

    let qtotal=dot*pe*0.8;
    let qm3=qtotal/1000;

    document.getElementById("resultado_caudal").innerHTML=
        "Q total = "+qtotal.toFixed(2)+" L/día<br>"+
        "Q = "+qm3.toFixed(2)+" m³/día";
}

// ==========================
// POBLACION EQUIVALENTE
// ==========================

function calcularPE(){

    let q=parseFloat(document.getElementById("qind").value);

    let dbo=parseFloat(document.getElementById("dbo").value);

    let qp=parseFloat(document.getElementById("qp").value);

    let pe1=(q*dbo)/60;

    let pe2=(1000*q)/qp;

    let pe=(pe1+pe2)/2;

    document.getElementById("resultado_pe").innerHTML=
        "PE C.Org = "+pe1.toFixed(2)+"<br>"+
        "PE Q = "+pe2.toFixed(2)+"<br>"+
        "PE Prom = "+pe.toFixed(2);
}

// ==========================
// CAMARA SEPTICA
// ==========================

function calcularCamara(){

    let p=parseFloat(document.getElementById("cam_pe").value);

    let q=parseFloat(document.getElementById("cam_q").value);

    let n=parseFloat(document.getElementById("cam_n").value);

    let t=parseFloat(document.getElementById("cam_t").value);

    let v=(0.001*p*q*0.25)+(0.04*p*n)+(0.001*t*p);

    v=v*1.10;

    let alto=Math.pow(v,1/6);

    let largo=alto*1.8;

    let ancho=v/(largo*alto);

    let tabique=largo*(2/3);

    document.getElementById("resultado_camara").innerHTML=
        "Volumen = "+v.toFixed(2)+" m³<br>"+
        "Largo = "+largo.toFixed(2)+" m<br>"+
        "Ancho = "+ancho.toFixed(2)+" m<br>"+
        "Alto = "+alto.toFixed(2)+" m<br>"+
        "Tabique divisor = "+tabique.toFixed(2)+" m";
}// ==========================
// POZO ABSORBENTE
// ==========================

function calcularPozo(){

    let pe=parseFloat(document.getElementById("p_pe").value);

    let dot=parseFloat(document.getElementById("p_dot").value);

    let d=parseFloat(document.getElementById("p_d").value);

    let inicio=parseFloat(document.getElementById("p_inicio").value);

    let q=pe*dot*0.8;

    let sup_inf=q/25;

    let sup_fondo=Math.PI*Math.pow(d/2,2);

    let perimetro=Math.PI*d;

    let h_filtrante=(sup_inf-sup_fondo)/perimetro;

    let profundidad_total=inicio+h_filtrante;

    document.getElementById("resultado_pozo").innerHTML=
        "Caudal = "+q.toFixed(2)+" L/día<br>"+
        "Superficie requerida = "+sup_inf.toFixed(2)+" m²<br>"+
        "Superficie fondo = "+sup_fondo.toFixed(2)+" m²<br>"+
        "Altura filtrante = "+h_filtrante.toFixed(2)+" m<br>"+
        "Profundidad total = "+profundidad_total.toFixed(2)+" m";
}
