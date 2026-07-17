const telas = document.querySelectorAll(".tela");


// ================= TROCAR TELAS =================

function trocarTela(id){

    telas.forEach(tela=>{

        tela.classList.remove("ativa");

    });


    setTimeout(()=>{

        document.getElementById(id).classList.add("ativa");

    },100);

}




// ================= ABRIR CONVITE =================


function abrirConvite(){


    const cortina = document.querySelector(".cortina");


    cortina.style.transition = "0.6s";

    cortina.style.transform = "scale(1.08)";

    cortina.style.opacity = "0";



    setTimeout(()=>{


        trocarTela("mensagem");



        cortina.style.transform = "";

        cortina.style.opacity = "";


    },600);



}





// ================= CONTINUAR =================


function mostrarInformacoes(){

    trocarTela("informacoes");

}





// ================= LOCAL =================


function mostrarLocal(){

    trocarTela("local");

}





// ================= DATA =================


function mostrarData(){

    trocarTela("data");

}





// ================= VOLTAR =================


function voltarInfo(){

    trocarTela("informacoes");

}





// ================= FINAL =================


function finalizar(){

    trocarTela("fim");


    criarCoracoes();

}





// ================= VOLTAR AO INICIO PELO CORAÇÃO =================


function voltarInicio(){

    trocarTela("inicio");

}





// ================= CORAÇÕES =================


function criarCoracoes(){


    for(let i = 0; i < 25; i++){


        let coracao = document.createElement("div");


        coracao.innerHTML = "❤️";


        coracao.style.position = "fixed";

        coracao.style.bottom = "-40px";

        coracao.style.left = Math.random()*100 + "%";

        coracao.style.fontSize =
        (20 + Math.random()*30) + "px";


        coracao.style.zIndex = "999";


        coracao.style.transition =
        "transform 5s linear, opacity 5s";



        document.body.appendChild(coracao);



        setTimeout(()=>{


            coracao.style.transform =
            "translateY(-110vh) rotate(360deg)";


            coracao.style.opacity = "0";



        },100);



        setTimeout(()=>{


            coracao.remove();



        },5500);



    }


}





// ================= EFEITO NOS BOTÕES =================


document.querySelectorAll("button").forEach(botao=>{


    botao.addEventListener("click",()=>{


        botao.style.transform="scale(.9)";



        setTimeout(()=>{


            botao.style.transform="";


        },150);



    });



});