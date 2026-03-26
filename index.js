
document.getElementById("compare-btn").onclick = function(){

    let expectedText = document.getElementById("expected").value;
    let actualText = document.getElementById("actual").value;

   
    let expectedLines = expectedText.split("\n");
    let actualLines = actualText.split("\n");

    let result = document.getElementById("result");
    result.innerHTML = " ";

    if(expectedLines.length != actualLines.length){
        let item = document.createElement("li");
        item.innerText = "Lines are not the same: Expected " + expectedLines.length + " Actual " + actualLines.length;
        result.appendChild(item);
    }


    for(let i = 0; i <= expectedLines.length; i++){   

        if(expectedLines[i] != actualLines[i]){

            let item = document.createElement("li");
            item.innerText = "Line " + i + " is wrong. Expected " + expectedLines[i] + " Actual " + actualLines[i];
            result.appendChild(item);
        }
    }

    if(result.innerHTML == ""){
        let item = document.createElement("li");
        item.innerText = "All correct";
        result.appendChild(item);
    }

};

document.getElementById("clear-btn").onclick = function(){

    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";
    document.getElementById("result").innerHTML = "";

};


