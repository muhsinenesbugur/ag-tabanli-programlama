const liste=document.getElementById("sepet-listesi");

function sepetliste(){
    const sepet=JSON.parse(localStorage.getItem("sepet")) || [];

    if (sepet.length===0) {
        liste.innerHTML="<p>Sepetiniz boş.</p>";
        return;
    }

    let html="";
    let toplam=0;

    sepet.forEach(function(urun, index){
        toplam+=urun.fiyat*urun.adet;
        html+=`
            <div class="sepet-urun">
                <span>${urun.ad}</span>
                <span>${urun.adet} adet</span>
                <span>${urun.fiyat * urun.adet} ₺</span>
                <button onclick="urunsil(${index})">Sil</button>
            </div>
        `;
    });

    html+=`<h3>Toplam: ${toplam} ₺</h3>`;
    html+=`<button class="sepeti-temizle" onclick="sepetitemizle()">Sepeti Temizle</button>`;
    liste.innerHTML=html;
}

function urunsil(index){
    const sepet=JSON.parse(localStorage.getItem("sepet")) || [];

    if (sepet[index].adet>1) {
        sepet[index].adet--;
    } else {
        sepet.splice(index,1);
    }

    localStorage.setItem("sepet",JSON.stringify(sepet));
    sepetliste();
}

function sepetitemizle(){
    localStorage.removeItem("sepet");
    sepetliste();
}

sepetliste();