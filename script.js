const gameArea=document.getElementById("gameArea");
const gameContent=document.getElementById("gameContent");
const closeGame=document.getElementById("closeGame");

document.querySelectorAll(".play").forEach(btn=>{
  btn.onclick=()=>openGame(btn.dataset.game);
});
closeGame.onclick=()=>gameArea.classList.add("hidden");

document.getElementById("themeBtn").onclick=()=>{
  document.body.classList.toggle("light-mode");
};

function openGame(type){
  gameArea.classList.remove("hidden");
  if(type==="clicker") clicker();
  if(type==="reaction") reaction();
  if(type==="guess") guess();
  gameArea.scrollIntoView({behavior:"smooth"});
}

function clicker(){
  gameContent.innerHTML=`
    <h2>🖱️ Click Master</h2>
    <p>Você tem <b id="time">10</b> segundos.</p>
    <p>Cliques: <b id="score">0</b></p>
    <button id="clickBtn" class="big-btn">CLIQUE!</button>`;
  let score=0,time=10,started=false,interval;
  const btn=document.getElementById("clickBtn");
  btn.onclick=()=>{
    if(!started){
      started=true;
      interval=setInterval(()=>{
        time--;
        document.getElementById("time").textContent=time;
        if(time<=0){
          clearInterval(interval);
          btn.disabled=true;
          btn.textContent="Fim! 🔥";
        }
      },1000);
    }
    if(time>0){
      score++;
      document.getElementById("score").textContent=score;
    }
  };
}

function reaction(){
  gameContent.innerHTML=`
    <h2>⚡ Teste de Reflexo</h2>
    <p>Quando ficar verde, clique o mais rápido possível.</p>
    <div id="reactionBox">Aguarde...</div>
    <p id="reactionResult"></p>
    <button class="game-btn" id="again">Tentar novamente</button>`;
  let box=document.getElementById("reactionBox"), result=document.getElementById("reactionResult");
  let start,ready=false,timer;
  function startGame(){
    box.classList.remove("light"); box.textContent="Aguarde...";
    ready=false; clearTimeout(timer);
    timer=setTimeout(()=>{
      box.classList.add("light"); box.textContent="CLIQUE!";
      start=performance.now(); ready=true;
    },1000+Math.random()*2500);
  }
  box.onclick=()=>{
    if(!ready){result.textContent="Ainda não! Espere o verde.";return}
    const ms=Math.round(performance.now()-start);
    result.textContent=`Seu tempo: ${ms} ms ⚡`;
    ready=false;
  };
  document.getElementById("again").onclick=startGame;
  startGame();
}

function guess(){
  const secret=Math.floor(Math.random()*100)+1;
  let attempts=0;
  gameContent.innerHTML=`
    <h2>🔢 Adivinhe o Número</h2>
    <p>Escolhi um número entre 1 e 100.</p>
    <input id="guessInput" type="number" min="1" max="100" placeholder="Seu palpite">
    <button id="guessBtn" class="game-btn">Tentar</button>
    <p id="guessResult"></p>
    <p>Tentativas: <b id="attempts">0</b></p>`;
  document.getElementById("guessBtn").onclick=()=>{
    const n=Number(document.getElementById("guessInput").value);
    const result=document.getElementById("guessResult");
    if(!n||n<1||n>100){result.textContent="Digite um número de 1 a 100.";return}
    attempts++; document.getElementById("attempts").textContent=attempts;
    if(n===secret){result.textContent=`🎉 Acertou em ${attempts} tentativa(s)!`;}
    else if(n<secret) result.textContent="É maior ⬆️";
    else result.textContent="É menor ⬇️";
  };
}
