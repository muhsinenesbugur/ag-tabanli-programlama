const favorikutusu=document.getElementById("favori-listesi");

function favoriliste(){
    const favoriler=favorilerial();

    if (favoriler.length===0){
        favorikutusu.className="";
        favorikutusu.innerHTML="<p>Henüz favori ürününüz yok.</p>";
        return;
    }

    favorikutusu.className="urunlistesi";
    favorikutusu.innerHTML="";

    favoriler.forEach(function(urun){
        const kart=document.createElement("div");
        kart.className="urunkarti";
        kart.innerHTML=`
            <img class="urunresmi" src="../img/urun${urun.id}.jpeg" alt="${urun.ad}">
            <div class="urunbaslik">
                <h3>${urun.ad}</h3>
                <button class="kalp">♥</button>
            </div>
            <p>${urun.fiyat} ₺</p>
            <button class="sepete-ekle">Sepete Ekle</button>
        `;

        kart.querySelector(".kalp").addEventListener("click",function(){
            favoridegistir(urun);
            favoriliste();
        });

        kart.querySelector(".sepete-ekle").addEventListener("click",function(){
            sepeteekle(urun);
        });

        favorikutusu.appendChild(kart);
    });
}

favoriliste();