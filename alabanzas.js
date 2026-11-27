// 1. Lista de canciones (agrega aquí todas las que necesites)
const alabanzas = [
  {
    titulo: "CRISTO",
    artista: "Miel San Marcos",
    url: "https://www.youtube.com/watch?v=RIYZpm-NxWM",
  },
  {
    titulo: "Purifícame (Versión)",
    artista: "Francheska Morales ft. Ricky & Ryan X Miel San Marcos",
    url: "https://www.youtube.com/watch?v=inWU1vzW2Ms",
  },
  {
    titulo: "Santo por Siempre (Versión)",
    artista: "ECCOS",
    url: "https://www.youtube.com/watch?v=sE2vem7PuHk",
  },
  {
    titulo: "Digno y Santo (Versión)",
    artista: "Johan y Sofi",
    url: "https://www.youtube.com/watch?v=qYDvR--_EqU",
  },
  {
    titulo: "Dios de lo imposible",
    artista: "Marco Barrientos",
    url: "https://www.youtube.com/watch?v=ZklsuEw8OOg",
  },
  {
    titulo: "Creo en Ti (Versión)",
    artista: "Julio Melgar ft. Marcela Gándara",
    url: "https://www.youtube.com/watch?v=8j069qJnAwM",
  },
  {
    titulo: "LA BONDAD DE DIOS (Versión)",
    artista: "Francheska Morales ft. Miel San Marcos",
    url: "https://www.youtube.com/watch?v=BTAhWEurzTE",
  },
  {
    titulo: "No hay lugar más alto",
    artista: "Miel San Marcos ft. Christine D'Clario",
    url: "https://www.youtube.com/watch?v=UbEUeFC3lh4",
  },
  {
    titulo: "Al que está sentado en el trono (Versión)",
    artista: "Generación 12 ft. Johan Manjarrés",
    url: "https://www.youtube.com/watch?v=yGSLKbpFLAU",
  },
  {
    titulo: "Gracias",
    artista: "Marcos Witt",
    url: "https://www.youtube.com/watch?v=Y27WgAWYd3U",
  },
  {
    titulo: "Este es mi deseo",
    artista: "Claudio Freidzon",
    url: "https://www.youtube.com/watch?v=L2EqWBfFWXs",
  },
  {
    titulo: "MI SANADOR",
    artista: "Miel San Marcos",
    url: "https://www.youtube.com/watch?v=pPSphmJx7GM",
  },
  {
    titulo: "Al Estar Ante Ti",
    artista: "Jesús Adrián Romero",
    url: "https://www.youtube.com/watch?v=TdpfjHeZLCk",
  },
  {
    titulo: "A Dios sea la Gloria (Versión)",
    artista: "Marcos Witt, Marcos Vidal y Marco Barrientos",
    url: "https://www.youtube.com/watch?v=OPXOuKy7ORo",
  },
  {
    titulo: "No Merecía Tanto Amor",
    artista: "Jesús Adrián Romero",
    url: "https://www.youtube.com/watch?v=ZEb7jS7K5z0",
  },
  {
    titulo: "En Tu Presencia",
    artista: "Jaime Murrell",
    url: "https://www.youtube.com/watch?v=BE2Slnik1ug",
  },
  {
    titulo: "Sumérgeme",
    artista: "Jesus Adrián Romero",
    url: "https://www.youtube.com/watch?v=qdCFT8k1vvE",
  },
  {
    titulo: "Con Tu Sangre",
    artista: "Marcos Witt",
    url: "https://www.youtube.com/watch?v=Q-mBhxGmpaA",
  },
  {
    titulo: "Sentado En Su Trono",
    artista: "Jesús Adrián Romero",
    url: "https://www.youtube.com/watch?v=PrNafmJNSmQ",
  },
  {
    titulo: "Cuán grande es Dios",
    artista: "God's Version",
    url: "https://www.youtube.com/watch?v=tbhVHj9AEsI",
  },
  {
    titulo: "Quiero Levantar Mis Manos (Versión)",
    artista: "Marcos Witt ft. Montesanto",
    url: "https://www.youtube.com/watch?v=tI70aR3lBIY",
  },
  {
    titulo: "Dame De Beber",
    artista: "Marco Barrientos",
    url: "https://www.youtube.com/watch?v=3cSENmro9Hc",
  },
  {
    titulo: "Tu Fidelidad",
    artista: "Marcos Witt",
    url: "https://www.youtube.com/watch?v=4dB5PIdHoVY",
  },
  {
    titulo: "Cuán Grande Es Él (Versión)",
    artista:
      "ECCOS ft. Antonio & Allison | Enoc Parra | Lowsan Melgar | Factor de Cambio | Joel Rocco",
    url: "https://www.youtube.com/watch?v=IVH4Vt5djXw",
  },
  {
    titulo: "Yo me rindo a Él (Versión)",
    artista: "Jesús Adrián Romero",
    url: "https://www.youtube.com/watch?v=uaEaX7p4Wq0",
  },
  {
    titulo: "Preciosa Sangre",
    artista: "César Darío",
    url: "https://www.youtube.com/watch?v=22X_ufAJJLY",
  },
  {
    titulo: "Escalando peldaños (Versión)",
    artista: "Vida Real Worship",
    url: "https://www.youtube.com/watch?v=26sttHklI4s",
  },
  {
    titulo: "El Señor es mi Rey (Versión)",
    artista: "Miel San Marcos ft. Tony Pérez",
    url: "https://www.youtube.com/watch?v=SR5dXX_eKCU",
  },
  {
    titulo: "Levanto Mis Manos",
    artista: "Samuel Hernandez",
    url: "https://www.youtube.com/watch?v=iM49tkRfJZs",
  },
  {
    titulo: "Majestuoso Poderoso",
    artista: "Marcos Witt",
    url: "https://www.youtube.com/watch?v=JNsrGoMZLq4",
  },
  {
    titulo: "El nombre de Jesús",
    artista: "José Ocampo",
    url: "https://www.youtube.com/watch?v=XNMfQuoIs6w",
  },
  {
    titulo: "Gracias Cristo (Versión)",
    artista: "Generación de Jesús",
    url: "https://www.youtube.com/watch?v=4QAJiLkf0I4",
  },
  {
    titulo: "Lléname Señor (Versión)",
    artista: "Marcos Witt",
    url: "https://www.youtube.com/watch?v=mE7QISK7XXE",
  },
  {
    titulo: "Yo Quiero Más De Ti",
    artista: "Jaime Murrell",
    url: "https://www.youtube.com/watch?v=XO2Jm986qXQ",
  },
  {
    titulo: "Dios está aquí",
    artista: "Javier Gacías Mateo",
    url: "https://www.youtube.com/watch?v=-1lEvbddHD8",
  },
  {
    titulo: "Está Cayendo",
    artista: "José Luis Reyes",
    url: "https://www.youtube.com/watch?v=slxWCex0heQ",
  },
  {
    titulo: "Hay Momentos (Versión)",
    artista: "Grupo Inspiración",
    url: "https://www.youtube.com/watch?v=v-IQmf4sarY",
  },
  {
    titulo: "Dios El Más Grande",
    artista: "Juan Carlos Alvarado",
    url: "https://www.youtube.com/watch?v=MMGUo2xmmEY",
  },
  {
    titulo: "Vamos Orando",
    artista: "Marcos Witt",
    url: "https://www.youtube.com/watch?v=bTOcAqShJhU",
  },
  {
    titulo: "Un Día A La Vez",
    artista: "Cruz y Blues Worship (Versión)",
    url: "https://www.youtube.com/watch?v=UlXvH-SNkBU",
  },
  {
    titulo: "Quiero Darte Adoración",
    artista: "Joel Ruano",
    url: "https://www.youtube.com/watch?v=BQc4xgBwHPg",
  },
  {
    titulo: "Nadie Pudo Amarme Como Cristo",
    artista: "Manuel Bonilla",
    url: "https://www.youtube.com/watch?v=-Lp0_bby3g0",
  },
  {
    titulo: "Soy Deudor",
    artista: "Juan Carlos Alvarado",
    url: "https://www.youtube.com/watch?v=YdmYaSFwprs",
  },
  {
    titulo: "Digno Eres",
    artista: "Joel Ruano",
    url: "https://www.youtube.com/watch?v=umrp6UBVj0U",
  },
  {
    titulo: "Aleluya/Te Adoramos",
    artista: "Tony Pérez",
    url: "https://www.youtube.com/watch?v=_zH7MZxPcNY",
  },
  {
    titulo: "Yo Sé Que Estás Aquí",
    artista: "Fernel Monroy",
    url: "https://www.youtube.com/watch?v=sg5KZwsLC7A",
  },
  {
    titulo: "Porque Tú Eres Rey de Reyes",
    artista: "Juan Carlos Alvarado",
    url: "https://www.youtube.com/watch?v=iv7xzjdH-HI",
  },
  {
    titulo: "Mereces la Gloria",
    artista: "Luigi Castro",
    url: "https://www.youtube.com/watch?v=r84T0l-_G3U",
  },
  {
    titulo: "Él Me Levantará",
    artista: "Tony Pérez",
    url: "https://www.youtube.com/watch?v=J1XnzpLqbG8",
  },
  {
    titulo: "Inúndame Señor con Tu Espíritu",
    artista: "Gladys Garcete",
    url: "https://www.youtube.com/watch?v=kdWFaxJFiCI",
  },
  {
    titulo: "Libre",
    artista: "Juan Carlos Alvarado",
    url: "https://www.youtube.com/watch?v=vqUwfgDyV6w",
  },
  {
    titulo: "Salmo 34",
    artista: "Katherine Cordero",
    url: "https://www.youtube.com/watch?v=QI0kqz_9pzE",
  },
  {
    titulo: "Muévete En Mí (Versión)",
    artista: "Medley Propósito ft. Bryan Matos y April Grace Jaspe",
    url: "https://www.youtube.com/watch?v=bgJmmo1uV-I",
  },
  {
    titulo: "Mirad Cuál Amor Nos Ha Dado El Padre (Versión)",
    artista: "María Luisa Piraquive",
    url: "https://www.youtube.com/watch?v=ZUrLpQl6Ww8",
  },
  {
    titulo: "Demos Gracias al Señor (Versión)",
    artista: "Matías Ramos",
    url: "https://www.youtube.com/watch?v=CKMWHGFqHhE",
  },
  {
    titulo: "Aquí estoy",
    artista: "Jaime Murrell",
    url: "https://www.youtube.com/watch?v=VBj0DM5wDiQ",
  },
  {
    titulo: "Si, Él Volverá",
    artista: "Oscar Medina",
    url: "https://www.youtube.com/watch?v=7bijDoHQhzM",
  },
  {
    titulo: "Canta Aleluya (Versión)",
    artista: "Maranatha! Latin",
    url: "https://www.youtube.com/watch?v=7jzInKNHOFo",
  },
  {
    titulo: "La Visión De La Cruz",
    artista: "Juan Carlos Alvarado",
    url: "https://www.youtube.com/watch?v=Rs-KfHvuHc8",
  },
  {
    titulo: "Mi alma volará (Versión)",
    artista: "Jared y Matías",
    url: "https://www.youtube.com/watch?v=7GmfAsb5YKY",
  },
  {
    titulo: "Seguro Que Vendrá",
    artista: "Harry Maldonado",
    url: "https://www.youtube.com/watch?v=mVXfHb8nRLQ",
  },
  {
    titulo: "Por Amor",
    artista: "Los Voceros de Cristo",
    url: "https://www.youtube.com/watch?v=EmGu30rumoc",
  },
  {
    titulo: "Gozo (Aunque Lo Llamen Locura) + Coritos (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=WsEM0fnuRvE",
  },
  {
    titulo: "Maravilloso es el Señor Jesús (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=J1yEsnCWvrE",
  },
  {
    titulo: "Espíritu de Dios (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=SB-PFvb59sw",
  },
  {
    titulo: "He decidido seguir a Cristo (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=WHVAa74cXjM",
  },
  {
    titulo: "Gózate delante del Señor (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=cBX8YN18lFQ",
  },
  {
    titulo: "Qué bueno es el Señor (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=x2HfLK0Fv54",
  },
  {
    titulo: "Estamos De Fiesta con Jesús (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=M8K1vy4yRY0",
  },
  {
    titulo: "El Maestro de Galilea (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=XjhnRerVFyE",
  },
  {
    titulo: "Si no hubiera sido por el Señor (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=eQdw0SB0jOI",
  },
  {
    titulo: "Te exaltaré, mi Dios, mi Rey (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=9bmNaJW2Dik",
  },
  {
    titulo: "Yo tengo un Amigo que me ama (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=k17KsdN0zxo",
  },
  {
    titulo: "Qué bueno es el Señor (que mis pecados perdonó) (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=MHD-eSRGWxw",
  },
  {
    titulo: "Sin Santidad Nadie Verá al Señor (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=m-iD4MWwoYE",
  },
  {
    titulo: "Me Libertó (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=uxX5nENsq7w",
  },
  {
    titulo: "Este es el Cristo que yo predico (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=QeepxsoQboQ",
  },
  {
    titulo: "Alabad a Jehová (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=9UtpgAkBE6A",
  },
  {
    titulo: "Yo me alegré (Yo iré) (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=LFhY4sweVhM",
  },
  {
    titulo: "Amémonos de corazón (Versión)",
    artista: "Dominio público",
    url: "https://www.youtube.com/watch?v=tDsFiU-sfYg",
  },
];

// 2. Función para renderizar las tarjetas en el HTML
const renderAlabanzas = (lista = alabanzas) => {
  const contenedor = document.getElementById("contenedor-alabanzas");
  const svgYouTube = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M23.498 6.186a2.994 2.994 0 00-2.107-2.117C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.391.569A2.994 2.994 0 00.502 6.186 31.26 31.26 0 000 12a31.26 31.26 0 00.502 5.814 2.994 2.994 0 002.107 2.117C4.495 20.5 12 20.5 12 20.5s7.505 0 9.391-.569a2.994 2.994 0 002.107-2.117A31.26 31.26 0 0024 12a31.26 31.26 0 00-.502-5.814zM9.75 15.568V8.432L15.818 12 9.75 15.568z"/>
    </svg>`;

  if (lista.length === 0) {
    contenedor.innerHTML = `<p class="texto-parrafo">No se encontraron alabanzas.</p>`;
    return;
  }

  contenedor.innerHTML = lista
    .map(
      (item) => `
    <div class="card">
      <h3>${item.titulo}</h3>
      <p class="hora">${item.artista}</p>
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="youtube">
        ${svgYouTube}
        Ver en YT
      </a>
    </div>
  `,
    )
    .join("");
};

// 3. Inicialización y evento del buscador
function obtenerYouTubeId(url) {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/,
  );
  return match ? match[1] : null;
}

document.addEventListener("DOMContentLoaded", () => {
  renderAlabanzas();

  const formBuscador = document.getElementById("form-buscador");
  const inputBuscador = document.getElementById("buscador");
  const modal = document.getElementById("modal-reproductor");
  const iframe = document.getElementById("youtube-iframe");
  const btnCerrar = document.getElementById("cerrar-modal");
  const enlaceDirecto = document.getElementById("enlace-directo-yt");

  const ejecutarBusqueda = () => {
    // ---------- BÚSQUEDA SIN TILDES ----------
    const termino = inputBuscador.value
      .toLowerCase()
      .normalize("NFD") // separa base + acento
      .replace(/[\u0300-\u036f]/g, "") // elimina los acentos
      .trim();

    const filtradas = alabanzas.filter((item) => {
      const tituloNorm = item.titulo
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      const artistaNorm = item.artista
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      return tituloNorm.includes(termino) || artistaNorm.includes(termino);
    });
    renderAlabanzas(filtradas);
  };

  if (inputBuscador) inputBuscador.addEventListener("input", ejecutarBusqueda);
  if (formBuscador) {
    formBuscador.addEventListener("submit", (e) => {
      e.preventDefault();
      ejecutarBusqueda();
    });
  }

  // Intercepta el clic en los botones de las tarjetas
  const contenedor = document.getElementById("contenedor-alabanzas");
  if (contenedor) {
    contenedor.addEventListener("click", (e) => {
      const enlace = e.target.closest("a.youtube");
      // Si el usuario hace clic normal sin apretar Ctrl/Cmd
      if (enlace && !e.ctrlKey && !e.metaKey && modal && iframe) {
        const videoId = obtenerYouTubeId(enlace.href);
        if (videoId) {
          e.preventDefault();
          iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
          if (enlaceDirecto) enlaceDirecto.href = enlace.href;
          modal.classList.add("activo");
        }
      }
    });
  }

  const cerrarModal = () => {
    if (modal && iframe) {
      modal.classList.remove("activo");
      iframe.src = "";
    }
  };

  if (btnCerrar) btnCerrar.addEventListener("click", cerrarModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) cerrarModal();
    });
  }
});
