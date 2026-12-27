const form=document.getElementById("iletisimformu");
const mesajkutusu=document.getElementById("mesajkutusu");
const sayac=document.getElementById("sayac");
const basari=document.getElementById("basari");

mesajkutusu.addEventListener("input",function(){
    sayac.textContent=mesajkutusu.value.length+" / 300";
});

form.addEventListener("submit",function(olay){
    olay.preventDefault();

    form.reset();
    sayac.textContent="0 / 300";
    basari.hidden=false;

    setTimeout(function(){
        basari.hidden=true;
    },3000);
});