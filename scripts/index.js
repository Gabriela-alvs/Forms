function validar(){
    const idade = document.getElementById("idade").value;
    const nivel = document.getElementById("nivel").value;
    const mensagem = document.getElementById("mensagem");

    if (idade >= 16 && nivel > 5) {
        mensagem.innerText = "Inscrição Aceita. Categoria PRO";
        mensagem.style.color = "green";

    } else if (idade >= 16 && nivel <= 5){
        mensagem.innerText = "Inscrição Aceita. Categoria INICIANTE";
        mensagem.style.color = "blue";

    } else {
        mensagem.innerText = "Inscrição negada. Idade mínimo: 16 anos";
        mensagem.style.color = "red";
    }

}

function validarDesafio1(){
    const nome = document.getElementById("nome1").value;
    const senha1 = document.getElementById("senha1").value;
    const senha2 = document.getElementById("senha2").value;
    const mensagem = document.getElementById("mensagem1");

    if (senha1.length >= 8) {
        if (senha1  == senha2) {
            mensagem.innerText = "Confirmado";
            mensagem.style.color = "green";
        } else {
           
            mensagem.innerText = "Caracteres não conferem"
            mensagem.style.color = "red";
        }
    } else {
       
         mensagem.innerText = "Erro";
         mensagem.style.color = "red";
    }

  
}

function validarDesafio2(){
    const nome = document.getElementById("nome2").value;
    const idade = document.getElementById("idade2").value;
    const aluno = document.getElementById("aluno");
    const mensagem = document.getElementById("mensagem2");
    console.log(aluno.checked);
if ( idade >= 60 || aluno.checked) {
    mensagem.innerText = "Desconto Aplicado";
    mensagem.style.color = "green";
} else {
    mensagem.innerText = "Não foi possível aplicar o desconto.";
    mensagem.style.color = "red";
}
    
    }



function validarDesafio3(){
    const nome = document.getElementById("nome3").value;
    const idade = document.getElementById("idade3").value;
    const mensagem = document.getElementById("mensagem3");
   const nomese = nome.replace(/\s/g, '');

if ( idade > 0 && nomese.length > 0) {      
    mensagem.innerText = "Confirmado!"; 
    mensagem.style.color = "green";
} else if (nomese.length == 0) {
mensagem.innerText = "Campo vazio.";
mensagem.style.color = "red";
}
else {
mensagem.innerText = "Idade Inválida.";
mensagem.style.color = "red";
}
            
}