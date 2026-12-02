let boton = document.getElementById("btnEnviar");

boton.addEventListener("click", () => {
    let puntaje = 0;
    let respuesta1 = document.getElementById("op").checked; //Maria Emilia Mernes
    let respuesta2 = document.getElementById("obi").checked; //Entre Ríos
    let respuesta3 = document.getElementById("oki").checked; // Recalienta 
    let respuesta4 = document.getElementById("inj").checked; //Duki
    let respuesta5 = document.getElementById("obku").checked; // Un Perro 

    let respuesta6 = document.getElementById("ombi").checked; // Roma
    let respuesta7 = document.getElementById("obri").checked; // Escorpio
    let respuesta8 = document.getElementById("obnv").checked; // María Becerra 
    let respuesta9 = document.getElementById("obbg").checked; //Carencias de cordura
    let respuesta10 = document.getElementById("oaq").checked; // Rojo pa la envidia 

    if (respuesta1) puntaje++;
    if (respuesta2) puntaje++;
    if (respuesta3) puntaje++;
    if (respuesta4) puntaje++;
    if (respuesta5) puntaje++;
    if (respuesta6) puntaje++;
    if (respuesta7) puntaje++;
    if (respuesta8) puntaje++;
    if (respuesta9) puntaje++;
    if (respuesta10) puntaje++;

    localStorage.setItem("total", puntaje);

    window.location.href = "fin.html";
});