let best=null;
const diff=document.getElementById("diff");
const intro=document.getElementById("int");
const gi=document.getElementById("gnum");
const gb= document.getElementById("gbtn");
const msg= document.getElementById("msg");
const hint= document.getElementById("hint");
const auT= document.getElementById("au");
const alT= document.getElementById("al");
const bsT= document.getElementById("bs");
const gl = document.getElementById("guesslist");
const retrybtn= document.getElementById("retry");
function newround(){
    const l=diff.value;
    if (l==='e'){
        max=50;
        attempt=10;
    }
   else if(l==='m'){
        max=100;
        attempt=10;
    }
    else{
        max=1000;
        attempt=15;
    }
    n=Math.floor(Math.random()*max)+1;
    used=0;
    g=[];
    intro.textContent = "I am thinking of a number between 1 and " + max;

    showmsg("","");
    hint.textContent="";
    gi.value="";
    gi.disabled=false;
    gb.disabled = false;
    retrybtn.classList.add("hidden");
    updates();
    showguess();
}
// did not understand so took help of youtube to explain me how to do this still unclear
function showmsg(text, colourClass) {
  msg.textContent = text;
  msg.classList.remove("correct", "wrong");
  if (colourClass !== "") {
    msg.classList.add(colourClass);
  }
}
function updates() {
    auT.textContent="Attempts used: " + used;
    alT.textContent="Attempts left: " + (attempt - used);
    let show = '';
    if (best===null){
        show='-';
    }
    else{
        show = best;
    }
    bsT.textContent = "Best score: " + show;
}
function showguess() {
  let text = "";
  for (let i = 0; i < g.length; i++) {
    text += g[i] +"  ";
  }
  gl.textContent = text;
}
function end() {
  gi.disabled = true;
  gb.disabled = true;
  retrybtn.classList.remove("hidden");
}
function gethint(guess) {
  const d = Math.abs(guess - n);
  if (d <= 5) {
    return "Very close!";
  }
  else if (d <= 15) {
    return "you are getting close !";
  }
  else {
    return "very far away ";
  }
}
function check(){
    const text=gi.value.trim();
    
    const guess = Number(text);
    used++;
    if (guess === n) {
        showmsg("correct! you got it in " + used + " attempts.", "correct");
        hint.textContent = "";
        if (best=== null || used < best) {
            best = used;
        }
        end();
    }
    else if(used >= attempt) {
        showmsg("Game over! The number was " + n, "wrong");
        hint.textContent = "";
        end();
    }
    else {
        if (guess>n){
            showmsg('enter a lower num' , 'wrong');
        }
        else{
            showmsg('enter a higher num','wrong');
        }

        hint.textContent=gethint(guess);
    }
    updates();
    showguess();
    gi.value="";
}
gb.addEventListener("click",check);
retrybtn.addEventListener("click", newround);
diff.addEventListener("change", newround);
newround();


