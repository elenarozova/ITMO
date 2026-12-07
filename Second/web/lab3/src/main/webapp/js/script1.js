const formX = document.getElementById("valueX");
const labelX = document.getElementById("labelX");
const formR = document.getElementById("valueR");
const labelR = document.getElementById("labelR");
const forma = document.getElementById("forma");
const err = document.getElementById("error");
const bodyTable = document.getElementById("bodyTable");
const clear = document.getElementById("clearLocalStorage");
const butPag = document.getElementById("buttonPagin");
const textPag = document.getElementById("textPagin");
const pagForm = document.getElementById("pagForm");
const labPag = document.getElementById("labPag");
const butLast = document.getElementById("last");
const butNext = document.getElementById("next");
let currentPage = 1;
let chocenRow = null;
let globalHistory = [];

let mash = 100;

const canvas = document.getElementById("grafic");
const ctx = canvas.getContext('2d');





let btextForLabelX = "Выберите X <br>Выбрано значение ";
labelX.innerHTML=btextForLabelX;
let textForX = "";
for (let index = -4; index <= 4; index++) {
    textForX += `<button type='button'>${index/2}</button>`;    
}

formX.innerHTML = textForX;

const inputX = document.getElementById("inputX");
formX.addEventListener("click", function(event){
    if (event.target.tagName == 'BUTTON'){
        const buttons = formX.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.style.backgroundColor = ""; 
        });
        event.target.style.backgroundColor = "palevioletred";
        let buttonValueX = event.target.textContent;
        labelX.innerHTML= btextForLabelX + buttonValueX;
        inputX.value = buttonValueX;
    }
})

let btextForLabelR = "Выберите R <br> ";
let textForR = "";
for (let index = 2; index <= 6; index++) {
    textForR += `<label><input type="checkbox" name="r" class="Rcheckbox" value="${index/2}"> ${index/2}</label>`;    
}

formR.innerHTML = textForR;

const checkboxes = document.querySelectorAll('.Rcheckbox');

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener('change', function (event) {
    if (this.checked) {
      checkboxes.forEach((otherCheckbox) => {
        if (otherCheckbox !== this) {
          otherCheckbox.checked = false;
        }
      });
      const rVal = parseFloat(event.target.value);
      drawCanvas(rVal, undefined, undefined, undefined);
    }
  });
});


clear.addEventListener("click", function(event){
    bodyTable.innerHTML = "";
})

pagForm.addEventListener("submit",function(event){
    event.preventDefault();
    currentPage = 1;
    const pagTest = textPag.value.replace(",",".");
    if(pagTest == ""){
        labPag.innerHTML = "";
        chocenRow = null;
        loadBodyTable();
        return;
    }
    if(isNaN(pagTest)){
        labPag.innerHTML = "Значение для пагинации должно быть числом"
        return;
    }
    const pag = Number(pagTest);
    if(!Number.isInteger(pag)){
        labPag.innerHTML = "Значение должно быть натуральным числом";
        return;
    }
    chocenRow = pag;
    loadBodyTable();

})
butLast.addEventListener("click",function(event){
    if (chocenRow!=null) {
        if (currentPage>1){
            currentPage-=1;
            renderRows(globalHistory);
        }
    }
})
butNext.addEventListener("click", function(event){
    if(chocenRow!=null){
        const countPage = Math.ceil(globalHistory.length/chocenRow);
        if (currentPage<countPage){
            currentPage+=1;
            renderRows(globalHistory);
        }
    }
})

forma.addEventListener("submit", function(event){
    event.preventDefault();
    err.innerHTML = "";
    const x = inputX.value;
    if (!x) {
        err.innerHTML = "Введите значение X";
        return;
    }
    const yt = document.getElementById("Ytext").value.replace(',','.');
    if (yt == ""){
        err.innerHTML = "Введите значение Y"
        return;
    }
    if (isNaN(yt)) {
        err.innerHTML = "Координата Y должна быть числом";
        return;
    }
    const y = parseFloat(yt);
    if (y<-3 || y>=3){
        err.innerHTML = "Координата Y должна быть в диапозоне (-3;3)";
        return;
    }

    const checkedR = document.querySelector('.Rcheckbox:checked');
    if (!checkedR) {
        err.innerHTML = "Выберите значение R";
        return;
    }
    const r = checkedR.value;
    sendPointToServer(x, y, r)
    

})

function loadBodyTable(){
    bodyTable.innerHTML = '';
    if (globalHistory.length>0) {
        renderRows(globalHistory);
    } else {
        fetch('controller?action=getHistory')
            .then(res => res.json())
            .then(data => {
                globalHistory = data;
                renderRows(globalHistory);
                
            })
            .catch(e => console.error("Ошибка загрузки истории:", e));
    }
}

function renderRows(history){
    bodyTable.innerHTML='';

    let someHistory = history; 
    if (chocenRow){
        const start = (currentPage-1)*chocenRow;
        const end = start + chocenRow;
        someHistory = history.slice(start, end);
    }
    someHistory.forEach(element => {
        let russianTime = element.date || "—"; 
        const timeWork = element.time_work || element.time || "0.000 ms";
        const row = document.createElement("tr");
        row.innerHTML = `<td>${element.x}</td>
                <td>${element.y}</td>
                <td>${element.r}</td>
                <td>${element.result}</td>
                <td>${russianTime}</td>
                <td>${timeWork}</td>`;
        bodyTable.appendChild(row);
    });
}

loadBodyTable();
window.addEventListener('timezonechange', loadBodyTable);


function drawCanvas(r, x, y, result){
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Динамический масштаб: чтобы диапазон X∈[-2.5,2.5], Y∈[-3.5,3.5] помещался
    const maxMathX = 2.5;
    const maxMathY = 3.5;
    const baseMashX = (canvas.width / 2) / maxMathX;
    const baseMashY = (canvas.height / 2) / maxMathY;
    const baseMash = Math.min(baseMashX, baseMashY);

    let currentR = parseFloat(r);
    if (isNaN(currentR)) currentR = 1.0;

    const R  = baseMash * currentR;
    const R2 = R / 2;

    // Очистка
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Перевод математических координат в экранные
    function toScreen(mx, my){
        return { sx: centerX + mx * baseMash, sy: centerY - my * baseMash };
    }

    // === Рисуем правильную фигуру ===
    // 1) Четверть круга в 1-м квадранте: от (0, R/2) до (R/2, 0)
    // 2) Прямоугольник в 4-м квадранте: (R/2, 0) → (R/2, -R) → (0, -R) → (0, 0)
    // 3) Треугольник в 3-м квадранте: (0, 0) → (-R/2, 0) → (0, -R)
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - R2);                        // (0, R/2)
    ctx.arc(centerX, centerY, R2, -Math.PI/2, 0, false);      // дуга до (R/2, 0)
    ctx.lineTo(centerX + R2, centerY + R);                    // вниз до (R/2, -R)
    ctx.lineTo(centerX,       centerY + R);                   // влево до (0, -R)
    ctx.lineTo(centerX - R2,  centerY);                       // вверх-влево до (-R/2, 0)
    ctx.closePath();
    ctx.fillStyle = "rgba(100, 149, 237, 0.5)";
    ctx.fill();

    // Оси
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.strokeStyle = "rgba(0,0,0,0.5)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Подписи
    ctx.font = "12px Arial";
    ctx.fillStyle = "black";

    const parsedR = parseFloat(r);
    const isNum = typeof parsedR === 'number' && !isNaN(parsedR);
    const tR      = isNum ? parsedR.toString()       : "R";
    const tMinusR = isNum ? (-parsedR).toString()    : "-R";
    const tR2     = isNum ? (parsedR/2).toString()   : "R/2";
    const tMinusR2= isNum ? (-parsedR/2).toString()  : "-R/2";

    // Ось X — снизу
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(tR,       centerX + R,  centerY + 5);
    ctx.fillText(tMinusR,  centerX - R,  centerY + 5);
    ctx.fillText(tR2,      centerX + R2, centerY + 5);
    ctx.fillText(tMinusR2, centerX - R2, centerY + 5);
    ctx.fillText("X",      canvas.width - 15, centerY + 5);

    // Ось Y — слева
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(tR,       centerX - 5, centerY - R);
    ctx.fillText(tMinusR,  centerX - 5, centerY + R);
    ctx.fillText(tR2,      centerX - 5, centerY - R2);
    ctx.fillText(tMinusR2, centerX - 5, centerY + R2);
    ctx.fillText("Y",      centerX - 5, 10);

    // Точка (только последняя)
    if (x !== undefined && y !== undefined &&
        !isNaN(parseFloat(x)) && !isNaN(parseFloat(y))) {
        const pt = toScreen(parseFloat(x), parseFloat(y));
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, 4, 0, Math.PI * 2);
        ctx.fillStyle = (result === true || result === "true") ? "green" : "red";
        ctx.fill();
        ctx.strokeStyle = "black";
        ctx.lineWidth = 1;
        ctx.stroke();
    }
}

canvas.addEventListener("click", function(event){
    err.innerHTML = "";
    const checkedR = document.querySelector('.Rcheckbox:checked');
    if (!checkedR) {
        err.innerHTML = "Выберите значение r";
        return;
    }
    const r = parseFloat(checkedR.value);

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;

    const clickX = (event.clientX - rect.left) * scaleX;
    const clickY = (event.clientY - rect.top)  * scaleY;

    const centerX = canvas.width  / 2;
    const centerY = canvas.height / 2;

    // Тот же масштаб, что в drawCanvas
    const maxMathX = 2.5;
    const maxMathY = 3.5;
    const baseMashX = (canvas.width / 2) / maxMathX;
    const baseMashY = (canvas.height / 2) / maxMathY;
    const baseMash = Math.min(baseMashX, baseMashY);

    const x =  (clickX - centerX) / baseMash;
    const y = -(clickY - centerY) / baseMash;

    // Ограничения по заданию: X ∈ [-2, 2], Y ∈ (-3, 3)
    if (x < -2 || x > 2 || y <= -3 || y >= 3) {
        err.innerHTML = "Клик вышел за допустимый диапазон (X: [-2,2], Y: (-3,3))";
        return;
    }

    sendPointToServer(x.toFixed(2), y.toFixed(2), r);
});

function sendPointToServer(x,y,r){
    const requestBody =`x=${encodeURIComponent(x)}&y=${encodeURIComponent(y)}&r=${encodeURIComponent(r)}`;

    fetch('controller?' + requestBody,{
            method:'GET',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }
    ).then(response =>{
        if (!response.ok) {
            throw new Error('Ошибочка(((');
        }
        return response.json();
    }).then(data => {
        if (data.error) {
            err.innerHTML = 'Ошибка сервера ${data.error}';
            return;            
        }
        err.innerHTML = "Данные успешно обработаны";
        globalHistory = data;
        currentPage = 1;
        renderRows(globalHistory);
        if (data.length > 0) {
            const lastResult = data[0];
            drawCanvas(r, lastResult.x, lastResult.y, lastResult.result);
        }
    }).catch(error => {
        console.error(error); 
        err.innerHTML = "Ошибочка";
    })
    
}

drawCanvas(undefined,undefined,undefined,undefined);