function sepeteekle(urun){
    const sepet=JSON.parse(localStorage.getItem("sepet")) || [];
    const eski=sepet.find(function(u){return u.id===urun.id;});

    if (eski){
        eski.adet++;
    } else {
        sepet.push({id:urun.id, ad:urun.ad, fiyat:urun.fiyat, adet:1});
    }

    localStorage.setItem("sepet",JSON.stringify(sepet));
}

const butonlar=document.querySelectorAll(".sepete-ekle");

butonlar.forEach(function(buton){
    const urun={
        id:buton.dataset.id,
        ad:buton.dataset.ad,
        fiyat:Number(buton.dataset.fiyat)
    };

    buton.addEventListener("click",function(){
        sepeteekle(urun);
    });

    const resim=document.createElement("img");
    resim.className="urunresmi";
    resim.src="../img/urun"+urun.id+".jpeg";
    resim.alt=urun.ad;
    buton.closest(".urunkarti").prepend(resim);
});

const kategoriler={
    bilgisayar:["1","2","3","10","14","18","19","20","21"],
    ses:["4","5","6","15"],
    telefon:["7","8","9","16","17"],
    depolama:["11","12","13"]
};

const kategoributonlari=document.querySelectorAll(".kategori");

kategoributonlari.forEach(function(secilen){
    secilen.addEventListener("click",function(){
        const kategori=secilen.dataset.kategori;

        butonlar.forEach(function(buton){
            const goster=kategori==="hepsi" || kategoriler[kategori].includes(buton.dataset.id);
            buton.closest(".urunkarti").style.display=goster ? "" : "none";
        });

        kategoributonlari.forEach(function(b){
            b.classList.remove("secili");
        });
        secilen.classList.add("secili");
    });
});

const gelen=new URLSearchParams(location.search).get("kategori");
const gelenbuton=document.querySelector(`.kategori[data-kategori="${gelen}"]`);

if (gelenbuton){
    gelenbuton.click();
}