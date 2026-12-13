document.getElementById("yukari").addEventListener("click",function(){
    window.scrollTo({top:0, behavior:"smooth"});
});

const temabutonu=document.createElement("button");
temabutonu.id="temabutonu";
document.body.appendChild(temabutonu);

function temayiuygula(koyu){
    if (koyu){
        document.documentElement.setAttribute("data-tema","koyu");
    } else {
        document.documentElement.removeAttribute("data-tema");
    }

    temabutonu.textContent=koyu ? "☀" : "☾";
    localStorage.setItem("tema", koyu ? "koyu" : "acik");
}

temayiuygula(localStorage.getItem("tema")==="koyu");

temabutonu.addEventListener("click",function(){
    const simdikoyu=document.documentElement.getAttribute("data-tema")==="koyu";
    temayiuygula(!simdikoyu);
});