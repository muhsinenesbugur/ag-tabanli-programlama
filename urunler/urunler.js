const butonlar=document.querySelectorAll(".sepete-ekle");

butonlar.forEach(function (buton) {
    buton.addEventListener("click", function () {
        const urun={
            id:buton.dataset.id,
            ad:buton.dataset.ad,
            fiyat:Number(buton.dataset.fiyat),
            adet:1
        };

        let sepet=JSON.parse(localStorage.getItem("sepet")) || [];

        const eskiadet=sepet.find(function (u) { return u.id === urun.id; });

        if (eskiadet){
            eskiadet.adet++;
        }else{
            sepet.push(urun);
        }

        localStorage.setItem("sepet", JSON.stringify(sepet));
        alert(urun.ad+" sepete eklendi");
    });
});