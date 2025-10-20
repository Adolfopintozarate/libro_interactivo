window.addEventListener("DOMContentLoaded", () => {

  // === Rutas de imagen (pon tus PNG en /img) ===
  const IMAGES = {
    airport:   "img/airport.png",
    train:     "img/train.png",
    city:      "img/city.png",
    desert:    "img/desert.png",
    jungle:    "img/jungle.png",
    mountain:  "img/mountain.png",
    beach:     "img/beach.png",
    temple:    "img/temple.png",
    market:    "img/market.png",
    nightbus:  "img/nightbus.png"
  };

 
  const bg = document.getElementById("bg");
  const title = document.getElementById("chapterTitle");
  const story = document.getElementById("story");
  const choices = document.getElementById("choices");
  const stamp = document.getElementById("stamp");
  const marker = document.getElementById("marker");

  
  async function typeText(el, text, speed=24){
    el.innerHTML = "";
    for(let i=0;i<text.length;i++){
      el.innerHTML += text.charAt(i);
      await new Promise(r=>setTimeout(r, speed));
    }
  }

  function passportStamp(){
    stamp.classList.remove("hidden");
    setTimeout(()=>stamp.classList.add("hidden"), 900);
  }
  function mapMarker(){
    marker.style.left = (40 + Math.random()*20) + "%";
    marker.style.top  = (50 + Math.random()*10) + "%";
    marker.classList.remove("hidden");
    setTimeout(()=>marker.classList.add("hidden"), 650);
  }
  function quickGlitch(){
    const old = bg.style.filter;
    bg.style.filter = "contrast(1.2) saturate(1.1) brightness(.95)";
    setTimeout(()=> bg.style.filter = old, 220);
  }
  function microEvent(){
    const r = Math.random();
    if(r < .34) passportStamp();
    else if(r < .68) mapMarker();
    else quickGlitch();
  }
  const chapters = {
    hub_airport: {
      title: "Aeropuerto — Salida",
      img: IMAGES.airport,
      text: "Tu mochila pesa menos que tus ganas. Un mapa doblado y un boleto abierto: la aventura comienza en el tablero de vuelos.",
      choices: [
        { label: "Tomar tren nocturno", next: "night_train", flavor: "Fuera, la ciudad parpadea como un faro distante." },
        { label: "Volar a una ciudad costera", next: "coastal_city" },
        { label: "Comprar billete a última hora", next: "desert_market", scare: true }
      ]
    },

    night_train: {
      title: "Tren Nocturno",
      img: IMAGES.nightbus,
      text: "El vagón murmura historias en varios idiomas. Fuera, solo siluetas y luces rojas.",
      choices: [
        { label: "Bajar en un pueblo de montaña", next: "mount_pass", flavor: "El aire se vuelve más frío y limpio." },
        { label: "Seguir hasta la gran ciudad", next: "urban_pulse" },
        { label: "Dormir y dejar que el destino elija", next: "random_jump", scare: true }
      ]
    },

    coastal_city: {
      title: "Ciudad Costera",
      img: IMAGES.city,
      text: "Calles con azulejos húmedos y cafés que huelen a pan caliente. El mar, a dos esquinas.",
      choices: [
        { label: "Caminar al muelle", next: "beach_day" },
        { label: "Perderse en el mercado", next: "desert_market" },
        { label: "Tomar bus al templo", next: "old_temple", flavor: "Una señora te desea buen viaje con una sonrisa." }
      ]
    },

    desert_market: {
      title: "Mercado del Desierto",
      img: IMAGES.market,
      text: "Sombras bajo telas coloridas, especias en el aire y regateo amable.",
      choices: [
        { label: "Cruzar las dunas con guías", next: "dune_cross" },
        { label: "Subir a un tren de mercancías", next: "night_train" },
        { label: "Comprar un mapa extraño", next: "jungle_path", scare: true }
      ]
    },

    dune_cross: {
      title: "Cruce de Dunas",
      img: IMAGES.desert,
      text: "El horizonte vibra. Cada paso hunde la bota; cada sorbo sabe a victoria.",
      choices: [
        { label: "Seguir la estrella del norte", next: "mount_pass" },
        { label: "Volver al mercado", next: "desert_market" }
      ]
    },

    mount_pass: {
      title: "Paso de Montaña",
      img: IMAGES.mountain,
      text: "El camino zigzaguea entre nubes. El silencio suena a pájaros lejanos.",
      choices: [
        { label: "Bajar a la ciudad", next: "urban_pulse" },
        { label: "Subir hasta el templo antiguo", next: "old_temple", flavor: "Te acompaña un perro con mirada sabia." }
      ]
    },

    urban_pulse: {
      title: "Pulso Urbano",
      img: IMAGES.city,
      text: "Rascacielos como brújulas de vidrio. Semáforos, saxofón, pasos y promesas.",
      choices: [
        { label: "Tomar bus a la playa", next: "beach_day" },
        { label: "Visitar la biblioteca oculta", next: "jungle_path", scare: true },
        { label: "Volver al aeropuerto", next: "hub_airport" }
      ]
    },

    old_temple: {
      title: "Templo Antiguo",
      img: IMAGES.temple,
      text: "Campanas minúsculas suenan con el viento. Un monje te ofrece té y silencio.",
      choices: [
        { label: "Meditar y seguir", next: "forest_camp", flavor: "Respiras hondo. El tiempo afloja." },
        { label: "Bajar hacia el muelle", next: "beach_day" }
      ]
    },

    jungle_path: {
      title: "Senda en la Selva",
      img: IMAGES.jungle,
      text: "Hojas enormes, sendero húmedo, un río que canta en voz baja.",
      choices: [
        { label: "Acampar junto al río", next: "forest_camp" },
        { label: "Seguir hasta el mar", next: "beach_day" }
      ]
    },

    forest_camp: {
      title: "Campamento",
      img: IMAGES.jungle,
      text: "La fogata dibuja mapas en el techo de hojas. Piensas en lo que dejaste y en lo que encontraste.",
      choices: [
        { label: "Escribir en la bitácora (final)", next: "ending_writer", accent: true },
        { label: "Seguir viajando", next: "hub_airport" }
      ]
    },

    beach_day: {
      title: "Playa",
      img: IMAGES.beach,
      text: "Arena que cruje y gaviotas distraídas. El sol firma tu pasaporte invisible.",
      choices: [
        { label: "Nadar y descansar (final)", next: "ending_slow", accent: true },
        { label: "Tomar barco a otra costa", next: "coastal_city" }
      ]
    },

    random_jump: {
      title: "Destino al Azar",
      img: IMAGES.train,
      text: "Despiertas con un sello nuevo y una historia que aún no recuerdas.",
      choices: [
        { label: "Explorar la ciudad cercana", next: "urban_pulse" },
        { label: "Ir a la montaña", next: "mount_pass" }
      ]
    },

    // FINALES
    ending_writer: {
      title: "Final — Bitácora",
      img: IMAGES.temple,
      text: "Escribes: “El mapa no estaba en el papel. Estaba en las personas”. Cierras el cuaderno. Mañana, otra página.",
      choices: [
        { label: "Reiniciar viaje", next: "hub_airport", accent: true }
      ]
    },
    ending_slow: {
      title: "Final — Ritmo Lento",
      img: IMAGES.beach,
      text: "Aprendes a estar sin llegar, a mirar sin buscar. El viaje continúa dentro.",
      choices: [
        { label: "Volver al inicio", next: "hub_airport", accent: true }
      ]
    }
  };

  // === Render ===
  async function show(key){
    const c = chapters[key]; if(!c) return;
    bg.src = c.img; title.textContent = c.title;
    await typeText(story, c.text);
    choices.innerHTML = "";

    c.choices.forEach(ch=>{
      const b = document.createElement("button");
      b.className = "btn" + (ch.accent ? " btn-accent" : "");
      b.textContent = ch.label;
      b.addEventListener("click", async ()=>{
        if(Math.random() < 0.25) microEvent(); // pequeño efecto
        if(ch.flavor) await typeText(story, ch.flavor, 18);
        show(ch.next);
      });
      choices.appendChild(b);
    });
  }

  show("hub_airport");
});
