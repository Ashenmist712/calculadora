const inputOctal = document.getElementById('inputOctal');
const selUser = document.getElementById('selUser');
const selGroup = document.getElementById('selGroup');
const selOthers = document.getElementById('selOthers');
const allSelects = [selUser, selGroup, selOthers];


function actualizarInput() {
    inputOctal.value = `${selUser.value}${selGroup.value}${selOthers.value}`;
}

function validarYActualizar() {

    let limpio = inputOctal.value.replace(/[^0-7]/g, '');
    
    
    if (limpio.length > 3) {
        limpio = limpio.substring(0, 3);
    }
    inputOctal.value = limpio;
    if (limpio.length === 3) {
        selUser.value = limpio[0];
        selGroup.value = limpio[1];
        selOthers.value = limpio[2];
    }
}


allSelects.forEach(s => s.addEventListener('change', actualizarInput));


inputOctal.addEventListener('input', validarYActualizar);


actualizarInput();