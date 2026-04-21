let lisper = [];
lisper.push(new Persona("11.111.111-1","Juan Pérez",31));
lisper.push(new Persona("22.222.222-2","Mabel Ortega",23));
lisper.push(new Persona("33.333.333-3","Pablo Díaz", 25));



const searchPersona = () => {
    let r = document.getElementById("txtrut").value;
    if(r.trim().length === 0){
        alert("Debe Digitar El Rut a Buscar!!");
        document.getElementById("txtrut").value = "";
    }else{
        let sw = 0;
        for(let i=0; i<lisper.length; i++){
            let per = lisper[i];
            if(r === per.rut){
                sw = 1;
                document.getElementById("txtnom").value = per.nombre;
                document.getElementById("txteda").value = per.edad;
                break;
            }
        }

        let msg = '';
        if(sw === 0){
            msg += `
                    <div class="mt-3 alert alert-warning alert-dismissible fade show" role="alert">
                        <strong>El Rut No Existe!</strong> Puede Registrar.
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                `;
        }else if(sw === 1){
            msg += `
                    <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
                    <strong>Rut Encontrado!</strong> Puede Modificar o Eliminar.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                `;
        }

        document.getElementById("mensajes").innerHTML = msg;

    }
}



const addPersona = () => {
    let r = document.getElementById("txtrut").value;
    let n = document.getElementById("txtnom").value;
    let e = document.getElementById("txteda").value;

    let errores = "";

    if(r.trim().length === 0){
        errores += "El Rut No Debe Quedar En Blanco.\n";
    }else if(r.trim().length<9 || r.trim().length>12){
        errores += "El Rut Debe Tener Entre 9 y 12 Caracteres.\n";
    }else{
        for(let i=0; i<lisper.length; i++){
            let per = lisper[i];
            if(r === per.rut){
                errores += "El Rut ("+r+") Ya Existe. Ingrese Un Rut Diferente.\n";
                break;
            }
        }
    }

    if(n.trim().length === 0){
        errores += "El Nombre No Debe Quedar En Blanco.\n";
    }else if(n.trim().length<1 || n.trim().length>20){
        errores += "El Nombre Debe Tener Entre 1 y 20 Caracteres.\n";
    }

    if(e.trim().length === 0){
        errores += "La Edad No Debe Quedar En Blanco.\n";
    }else if(Number(e)<1 || Number(e)>120){
        errores += "La Edad Debe Estar Entre 1 y 120.\n";
    }

    if(errores !== ""){
        alert(errores);
    }else{
        let per = new Persona(r, n, Number(e));
        lisper.push(per);

        document.getElementById("txtrut").value = "";
        document.getElementById("txtnom").value = "";
        document.getElementById("txteda").value = "";

        /*
        let msg = '<div class=" mt-3 alert alert-success alert-dismissible fade show" role="alert">';
        msg += '<strong>Persona Registrada Correctamente!!</strong>';
        msg += '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';
        msg += '</div>';
        */

        let msg = `
                <div class="mt-3  alert alert-success alert-dismissible fade show" role="alert">
                <strong>Persona Registrada Correctamente!!</strong>.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
                `;

        document.getElementById("mensajes").innerHTML = msg;

        showPersonas();

    }
}



const showPersonas = () => {
    let filas = "";
    for(let i=0; i<lisper.length; i++){
        let per = lisper[i];
        filas += `
                    <tr>
                        <td>${ (i+1) }</td>
                        <td>${ per.rut }</td>
                        <td>${ per.nombre }</td>
                        <td>${ per.edad }</td>
                    </tr>
                `;
    }
    document.getElementById("contenidoTabla").innerHTML = filas;
}

const updatePersona = () => {
    let r = document.getElementById('txtrut').value;
    let n = document.getElementById('txtnom').value;
    let e = document.getElementById('txteda').value;

    let sw = 0;
    let errores = '';

    if(r.trim().length === 0) {
        errores += "El Rut No Debe quedar en blanco!! \n";

    }else if(r.trim().length < 9 || r.trim().length > 12) {
        errores += "El rut debe tener entre 9 y 12 caracteres. \n";
    }

    if(n.trim().length === 0) {
        errores += "El Nombre No Debe quedar en blanco!! \n";

    }else if(n.trim().length < 1 || n.trim().length > 20) {
        errores += "El Nombre debe tener entre 1 y 20 caracteres. \n";
    }

    if(e.trim().length === 0) {
        errores += "La Edad No Debe quedar en blanco!! \n";

    }else if(Number(e) < 1 || Number(e) > 100) {
        errores += "La Edad debe estar entre 1 y 100 Años. \n";
    }

    if(errores !== "") {
        alert(errores);
    }else {
        sw = 0;
        for(let i = 0; i < lisper.length; i++) {
            let per = lisper[i];

            if(per.rut === r) {
                let x = confirm("Esta seguro que quiere modificar los datos " + r + " ? \n")

                if(x === true) {
                    sw = 1;
                    lisper[i].nombre = n;
                    lisper[i].edad = e;
                    break;
                }else {
                    sw = 2;
                    break;
                }
            }
        }
        let msg = "";
        if (sw === 0) {
            msg += `
                <div class="alert alert-warning alert-dismissible fade show" role="alert">
                    <strong>EL RUT NO EXISTE!!</strong> Imposible modificar!!!
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
        } else if(sw === 1){
            msg += `
                <div class="alert alert-succes alert-dismissible fade show" role="alert">
                    <strong>FELICITACIONES!!</strong> Datos modificados correctamente!!!
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
        } else if(sw === 2) {
            msg = "";
        }

        document.getElementById("mensajes").innerHTML = msg;
        document.getElementById("txtrut").value = "";
        document.getElementById("txtnom").value = "";
        document.getElementById("txteda").value = "";
        showPersonas();
    }
}

const deletePersona = () => {
    let r = document.getElementById("txtrut").value;

    if(r.trim().length === 0) {
        alert("Debe digitar el rut a eliminar!!");
        document.getElementById("txtrut").value = "";
    } else {
        let sw = 0;
        for(let i = 0; i< lisper.length; i++) {
            let per = lisper[i];
            if (r === per.rut) {
                let x = confirm("Estas seguro de eliminar a las persona con este rut" + r + "?");
                if (x === true) {
                    sw = 1;
                    lisper.splice(i, 1);
                    break;
                } else {
                    sw = 2;
                    break;
                }
            }
        }
        let msg = "";
        if(sw === 0) {
            msg += `
                <div class="alert alert-warning alert-dismissible fade show" role="alert">
                    <strong>EL RUT NO EXISTE</strong> NO SE LOGRO ELIMINAR!!.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
        }else if(sw === 1) {
            msg += `
                <div class="alert alert-succes alert-dismissible fade show" role="alert">
                    <strong>FELICITACIONES!!</strong> Datos eliminados correctamente!!!
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
        } else if(sw === 2) {
            msg = '';
        }
        document.getElementById("mensajes").innerHTML = msg;
        document.getElementById("txtrut").value = "";
        document.getElementById("txtnom").value = "";
        document.getElementById("txteda").value = "";
        showPersonas();
    }
}