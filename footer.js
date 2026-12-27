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

const kullanici=JSON.parse(localStorage.getItem("kullanici"));
const kayitlinki=document.querySelector(".kayitkisimi");

if (kullanici && kayitlinki){
    kayitlinki.textContent="Merhaba, "+kullanici.ad;

    kayitlinki.addEventListener("click",function(olay){
        if (confirm("Çıkış yapmak istiyor musun?")){
            localStorage.removeItem("kullanici");
        } else {
            olay.preventDefault();
        }
    });
}