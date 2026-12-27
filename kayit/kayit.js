const form=document.getElementById("kayitformu");
const sifre=document.getElementById("sifre");
const goster=document.getElementById("goster");

goster.addEventListener("change",function(){
    sifre.type=goster.checked ? "text" : "password";
});

form.addEventListener("submit",function(olay){
    olay.preventDefault();

    const kullanici={
        ad:document.getElementById("ad").value,
        eposta:document.getElementById("eposta").value
    };

    localStorage.setItem("kullanici",JSON.stringify(kullanici));
    alert("Kayıt başarılı");
    location.href="../index.html";
});

document.getElementById("misafir").addEventListener("click",function(){
    localStorage.setItem("kullanici",JSON.stringify({ad:"Misafir"}));
    location.href="../index.html";
});