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
                <span class="adet-alani">
                    <button onclick="adetazalt(${index})">−</button>
                    <span>${urun.adet}</span>
                    <button onclick="adetarttir(${index})">+</button>
                </span>
                <span>${urun.fiyat * urun.adet} ₺</span>
                <button onclick="urunsil(${index})">Sil</button>
            </div>
        `;
    });

    html+=`<h3>Toplam: ${toplam} ₺</h3>`;
    html+=`
        <div class="sepet-butonlar">
            <button class="siparis-butonu" onclick="siparisitamamla()">Siparişi Tamamla</button>
            <button class="sepeti-temizle" onclick="sepetitemizle()">Sepeti Temizle</button>
        </div>
    `;
    liste.innerHTML=html;
}

function urunsil(index){
    const sepet=JSON.parse(localStorage.getItem("sepet")) || [];

    sepet.splice(index,1);

    localStorage.setItem("sepet",JSON.stringify(sepet));
    sepetliste();
}

function sepetitemizle(){
    localStorage.removeItem("sepet");
    sepetliste();
}

function adetarttir(index){
    const sepet=JSON.parse(localStorage.getItem("sepet")) || [];

    sepet[index].adet++;

    localStorage.setItem("sepet",JSON.stringify(sepet));
    sepetliste();
}

function adetazalt(index){
    const sepet=JSON.parse(localStorage.getItem("sepet")) || [];

    if (sepet[index].adet>1) {
        sepet[index].adet--;
        localStorage.setItem("sepet",JSON.stringify(sepet));
        sepetliste();
    }
}

function siparisitamamla(){
    const kullanici=JSON.parse(localStorage.getItem("kullanici"));

    if (!kullanici) {
        alert("Siparişi tamamlamak için önce kayıt olun ya da misafir girişi yapın.");
        location.href="../kayit/kayit.html";
        return;
    }

    localStorage.removeItem("sepet");

    const mesaj=document.createElement("p");
    mesaj.className="siparis-mesaj";
    mesaj.textContent="Siparişiniz alındı, teşekkürler "+kullanici.ad+"!";

    liste.innerHTML="";
    liste.appendChild(mesaj);
}

sepetliste();