
/*function limparStorage(){
    localStorage.clear();
}*/

function salvarDados(){
    let nome = document.getElementById("entrada").value;
 
    localStorage.setItem("Nome",nome);
 
    //limparStorage()
}

