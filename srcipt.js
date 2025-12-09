let row_no = 100;
let col_no = 26;

// create head-row
for(let i = 1; i <= col_no; i++){
    const cell = document.createElement("div");
    cell.innerText = String.fromCharCode(64 + i);
    cell.classList.add("head-row");
    document.getElementById("head-row").appendChild(cell);
}

// create serial bar
for(let i = 1; i <= row_no; i++){
    const cell = document.createElement("div");
    cell.innerText = i;
    cell.classList.add("serial-col");
    document.getElementById("serial-col").appendChild(cell);
}

// create body row 
for(let i = 0; i < row_no; i++){
    const cell = document.createElement("div");
    cell.classList.add("body-div");
    document.getElementById("body").appendChild(cell);
}

const body_div = document.getElementsByClassName("body-div");
// add small div in body row
for(let i = 0; i < row_no; i++){
    for(let j = 1; j <= col_no; j++){
        const cell = document.createElement("div"); // to reduce render time of browser
        cell.contentEditable = true;
        cell.classList.add("body-input");
        cell.id = `${String.fromCharCode(64 + j)}${i + 1}`;
        body_div[i].appendChild(cell);
    }
}

// Operation on the input div

// Stop form from relaod
const form = document.getElementById("form-input");
form.addEventListener('submit', (e)=>{
    e.preventDefault();
});

let selectedCell = document.getElementById("A1");
selectedCell.classList.add("after_click")
let pre = null;
const body = document.getElementById("body");
let data = {};
body.addEventListener("click", (e) =>{
    selectedCell = e.target.closest("div");
    selectedCell.classList.add("after_click");
    e.stopPropagation();
    if(selectedCell != pre){
        form.reset();
    }
    pre = selectedCell;
    if(data.hasOwnProperty()){
        return;
    }
});
form.addEventListener("input", ()=>{
    if(selectedCell == null){
        alert("Select the cell");
        form.reset();
        return;
    }
    data = {
        fontSize : form["font_size"].value,
        font_family : form["font-family"].value,
        bold : form["bold"].checked,
        italic : form["italic"].checked,
        underlined : form["underline"].checked,
        strike : form["strikethrough"].checked,
        text_col : form["text-color"].value,
        backgroundcolor : form["fill_color"].value,
        align : form["align"].value
    };
    selectedCell.style.fontSize = data.fontSize + "px";
    selectedCell.style.fontFamily = data.font_family;
    selectedCell.style.fontWeight = data.bold == true ? "bold" : "normal";
    selectedCell.style.fontStyle = data.italic == true ? "italic" : "normal";
    selectedCell.style.textDecoration = data.underlined == true ? "underline" : "none";
    selectedCell.style.textDecoration = data.strike == true ? "line-through" : "none";
    selectedCell.style.color = data.text_col;
    selectedCell.style.backgroundColor = data.backgroundcolor;
    selectedCell.style.textAlign = data.align;    
});