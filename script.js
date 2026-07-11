//==================================================
//
// PER BEATRICE ❤️
//
// Versione Premium
//
//==================================================


//==================================================
// ELEMENTI
//==================================================

const intro = document.getElementById("intro");

const story = document.getElementById("story");

const ending = document.getElementById("ending");

const startButton = document.getElementById("startButton");

const title = document.getElementById("title");

const text = document.getElementById("text");

const buttons = document.getElementById("buttons");

const extraArea = document.getElementById("extraArea");

const progressBar = document.getElementById("progressBar");


//==================================================
// CONFIGURAZIONE
//==================================================

// INSERISCI IL TUO NUMERO

const whatsappNumber = "393425045873";

let currentPage = 0;

let risposta1 = "";

let risposta2 = "";

let typing = false;


//==================================================
// PAGINE
//==================================================

const pages = [

{

type:"message",

title:"Ciao... ❤️",

text:`Ammetto che mi sono sentito un pochino offeso, voglio essere sincero.

So che sei presa dall'esame e capisco benissimo che in questo periodo hai mille pensieri per la testa.

Però, per me, fare un'apertura di quel tipo, poi vederla dimenticata e sapere che addirittura faceva sorridere... non lo so, mi ha lasciato un po' stranito.

Non è una questione di rabbia, è semplicemente come mi sono sentito.`,

button:"Continua"

},

{

type:"question",

title:"Domanda",

text:"Ti sei innervosita leggendo questo e arrivati a questo punto?",

answers:[
"Sì",
"No",
"Forse",
"No e lo capisco"
],

save:"risposta1"

},

{

type:"message",

text:`So che stavi studiando ecc., voleva essere un modo per mettere un po' di "brio" o come vogliamo chiamarlo, un po' di erotismo in questi giorni così, so che può sembrare strano... o assurdo.`,

button:"Continua"

},

{

type:"question",

title:"Domanda",

text:"Ora invece, ti senti più innervosita leggendo questo e arrivati a questo punto?",

answers:[
"Sì",
"No",
"Forse",
"No e lo capisco"
],

save:"risposta2"

},

{

type:"message",

text:`Poi… vabbè, sai cosa possibilmente potrei pensare… e sono consapevole di sbagliarmi, volevo solo esternare questi pensieri e queste parole in modo non melodrammatico.`,

button:"Continua"

},

{

type:"message",

text:`Sappi che ai miei occhi sei uno splendore, sorridi.`,

button:"Continua"

},

{

type:"message",

text:`Spero che lo studio sia proseguito bene.`,

button:"Continua"

},

{

type:"input",

title:"I tuoi pensieri ❤️",

text:"Se ti va, scrivimi cosa hai pensato leggendo tutto questo."

}

];
//==================================================
// BLOCCO 2
// INTRO + CAMBIO SCHERMATE
//==================================================

// Avvia l'esperienza
startButton.addEventListener("click", () => {

    intro.classList.remove("active");

    setTimeout(() => {

        story.classList.add("active");

        renderPage();

    }, 700);

});

//==================================================
// PAGINA SUCCESSIVA
//==================================================

function nextPage(){

    if(typing) return;

    const card = document.querySelector(".card");

    card.classList.add("hide");

    setTimeout(()=>{

        currentPage++;

        if(currentPage >= pages.length){

            showEnding();

            return;

        }

        renderPage();

        card.classList.remove("hide");

        card.classList.add("show");

        setTimeout(()=>{

            card.classList.remove("show");

        },650);

    },450);

}

//==================================================
// BARRA AVANZAMENTO
//==================================================

function updateProgress(){

    const percentage =
    ((currentPage + 1) / pages.length) * 100;

    progressBar.style.width =
    percentage + "%";

}
//==================================================
// BLOCCO 3
// TYPEWRITER + RENDER PAGINE
//==================================================

function typeWriter(message, callback){

    typing = true;

    text.innerHTML = "";

    buttons.innerHTML = "";

    extraArea.innerHTML = "";

    let i = 0;

    function write(){

        if(i < message.length){

            if(message.charAt(i) === "\n"){

                text.innerHTML += "<br>";

            }else{

                text.innerHTML += message.charAt(i);

            }

            i++;

            setTimeout(write,22);

        }else{

            typing = false;

            if(callback){

                callback();

            }

        }

    }

    write();

}


//==================================================
// RENDER
//==================================================

function renderPage(){

    updateProgress();

    const page = pages[currentPage];

    title.textContent = page.title || "";

    typeWriter(page.text,()=>{

        if(page.type==="message"){

            createContinueButton(page.button);

        }

        if(page.type==="question"){

            createQuestionButtons(page);

        }

        if(page.type==="input"){

            createInputPage();

        }

    });

}


//==================================================
// CONTINUA
//==================================================

function createContinueButton(label){

    const button = document.createElement("button");

    button.textContent = label;

    button.style.opacity="0";

    buttons.appendChild(button);

    requestAnimationFrame(()=>{

        button.style.transition=".45s";

        button.style.opacity="1";

    });

    button.onclick=nextPage;

}
//==================================================
// BLOCCO 4
// DOMANDE + INPUT
//==================================================

function createQuestionButtons(page){

    page.answers.forEach(answer=>{

        const button = document.createElement("button");

        button.textContent = answer;

        button.onclick=()=>{

            document
            .querySelectorAll("#buttons button")
            .forEach(btn=>{

                btn.disabled=true;

            });

            button.classList.add("selected");

            if(page.save==="risposta1"){

                risposta1=answer;

            }

            if(page.save==="risposta2"){

                risposta2=answer;

            }

            setTimeout(()=>{

                nextPage();

            },650);

        }

        buttons.appendChild(button);

    });

}


//==================================================
// PAGINA FINALE
//==================================================

function createInputPage(){

    const textarea=document.createElement("textarea");

    textarea.id="pensieri";

    textarea.placeholder="Scrivi qui quello che vuoi...";

    extraArea.appendChild(textarea);

    const button=document.createElement("button");

    button.textContent="Invia su WhatsApp ❤️";

    button.onclick=sendWhatsapp;

    button.style.opacity="0";

    buttons.appendChild(button);

    requestAnimationFrame(()=>{

        button.style.transition=".45s";

        button.style.opacity="1";

    });

}
//==================================================
// BLOCCO 5
// FINALE + WHATSAPP + AVVIO
//==================================================

function showEnding(){

    story.classList.remove("active");

    ending.classList.add("active");

    setTimeout(()=>{

        openWhatsapp();

    },2000);

}


//==================================================
// WHATSAPP
//==================================================

function sendWhatsapp(){

    openWhatsapp();

}


function openWhatsapp(){

    const pensieri =
    document.getElementById("pensieri").value.trim();

    const message =

`Ciao ❤️

Queste sono le mie risposte.

────────────────────

Domanda 1:
${risposta1}

Domanda 2:
${risposta2}

────────────────────

I miei pensieri:

${pensieri}

❤️`;

    const url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url,"_blank");

}


//==================================================
// AVVIO
//==================================================

intro.classList.add("active");
//==================================================
// TYPEWRITER PREMIUM
//==================================================

function typeWriter(message, callback){

    typing = true;

    buttons.innerHTML = "";
    extraArea.innerHTML = "";

    text.innerHTML = "";

    const cursor = document.createElement("span");

    cursor.className = "cursor";

    cursor.innerHTML = "|";

    text.appendChild(cursor);

    let i = 0;

    function write(){

        if(i < message.length){

            cursor.remove();

            if(message[i] === "\n"){

                text.innerHTML += "<br>";

            }else{

                text.innerHTML += message[i];

            }

            text.appendChild(cursor);

            i++;

            setTimeout(write,18);

        }else{

            cursor.remove();

            typing = false;

            if(callback){

                setTimeout(callback,350);

            }

        }

    }

    write();

}
//==================================================
// CANVAS PREMIUM
//==================================================

const canvas = document.getElementById("space");

const ctx = canvas.getContext("2d");

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

function resizeCanvas(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

const particles=[];

for(let i=0;i<120;i++){

    particles.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2+0.4,

        speed:Math.random()*0.25+0.05,

        alpha:Math.random()

    });

}

function animateBackground(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.y-=p.speed;

        if(p.y<0){

            p.y=canvas.height;

            p.x=Math.random()*canvas.width;

        }

        ctx.beginPath();

        ctx.fillStyle=`rgba(255,255,255,${p.alpha})`;

        ctx.arc(

            p.x,

            p.y,

            p.r,

            0,

            Math.PI*2

        );

        ctx.fill();

    });

    requestAnimationFrame(animateBackground);

}

animateBackground();