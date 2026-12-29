// Add agent profiles here using the fields documented in README.md.
const agentProfiles = [
  {
    name: "Lisandra Figueroa",
    role: "Broker",
    photo: "assets/lisandra-figueroa.jpg",
    phone: "(239) 200-7005",
    email: "lisandrafigueroa1@gmail.com"
  },
  {
    name: "Reynier Sambrine",
    role: "Broker Associate",
    photo: "assets/reynier-sambrine.jpg",
    photoSrcset: "assets/reynier-sambrine-200.jpg 200w, " +
      "assets/reynier-sambrine-400.jpg 400w, " +
      "assets/reynier-sambrine-600.jpg 600w, " +
      "assets/reynier-sambrine-800.jpg 800w",
    phone: "(239) 600-0525",
    email: "sambrinereynier@gmail.com",
    website: "https://reyniersambrine.com"
  },
  {
    name: "Arianna Jorrin",
    role: "Broker Associate",
    photo: "assets/arianna-jorrin.jpg",
    phone: "(239) 200-8996",
    email: "arijorrin@gmail.com",
    website: "https://ariannajorrinrealtor.com"
  },
  {
    name: "Maria Fernanda Arvelo",
    role: "Sales Associate",
    photo: "assets/maria-fernanda-arvelo.jpg",
    phone: "(786) 786-4145",
    email: "mariafernandasellsflorida@gmail.com"
  },
  {
    name: "Camila Sánchez",
    role: "Sales Associate",
    photo: "assets/camila-sanchez.jpg",
    phone: "(443) 522-3313",
    email: "camilasp.realestate@gmail.com"
  },
  {
    name: "Dailyn Benítez",
    role: "Sales Associate",
    photo: "assets/dailyn-benitez.jpg",
    phone: "(239) 316-6570",
    email: "dailynrealestate@gmail.com"
  },
  {
    name: "Neylis Falcón",
    role: "Sales Associate",
    photo: "assets/neylis-falcon.jpg",
    phone: "(786) 812-6544",
    email: "falconneylis1999@gmail.com"
  },
  {
    name: "Geidy Acosta",
    role: "Sales Associate",
    photo: "assets/geidy-acosta.jpg",
    phone: "(502) 975-8800",
    email: "geidyrivero87@icloud.com"
  },
  {
    name: "Yanelys Gómez",
    role: "Sales Associate",
    photo: "assets/yanelys-gomez.png",
    phone: "(239) 300-3690",
    email: "lizgomezagent@gmail.com"
  },
  {
    name: "Adilu Viera",
    role: "Sales Associate",
    photo: "assets/adilu-viera.jpg",
    phone: "(305) 733-0097",
    email: "adiluvierarealtor@gmail.com"
  },
  {
    name: "Melisa Santana",
    role: "Sales Associate",
    photo: "assets/melisa-santana.jpg",
    phone: "(305) 494-8451",
    email: "melisasantana1998@gmail.com"
  },
  {
    name: "Lazara Zaldívar",
    role: "Sales Associate",
    photo: "assets/lazara-zaldivar.jpg",
    phone: "(786) 716-3580",
    email: "lazara.realtorfl@gmail.com"
  },
  {
    name: "Yunaisis Boyé",
    role: "Sales Associate",
    photo: "assets/yunaisis-boye.jpg",
    phone: "(239) 200-5389",
    email: "yunaisis0207@gmail.com"
  },
  {
    name: "Claudia García",
    role: "Sales Associate",
    photo: "assets/claudia-garcia.jpg",
    phone: "(305) 790-4998",
    email: "claudiagarcia.realtor25@gmail.com"
  },
  {
    name: "Britney Martínez",
    role: "Sales Associate",
    photo: "assets/britney-martinez.png",
    phone: "(239) 296-6045",
    email: "britneyemg@gmail.com"
  },
  {
    name: "Yulianka Batista",
    role: "Sales Associate",
    photo: "assets/yulianka-batista.jpg",
    phone: "(239) 228-9574",
    email: "yulianka.batista3891@gmail.com"
  },
  {
    name: "Adriana Yanes",
    role: "Sales Associate",
    photo: "assets/adriana-yanes.jpg",
    phone: "(786) 939-5597",
    email: "yanesaguilaradriana295@gmail.com"
  },
  {
    name: "Brian García",
    role: "Sales Associate",
    photo: "assets/brian-garcia.png",
    phone: "(239) 986-0061",
    email: "briangarcia9205@gmail.com"
  },
  {
    name: "Alondra Chávez",
    role: "Sales Associate",
    photo: "assets/alondra-chavez.jpg",
    phone: "(239) 682-8552",
    email: "chavezalondra02@gmail.com"
  },
  {
    name: "Ayli Medina",
    role: "Sales Associate",
    photo: "assets/ayli-medina.png",
    phone: "(239) 919-9932",
    email: "aylimedinahome@gmail.com"
  },
  {
    name: "Claudia Castano",
    role: "Sales Associate",
    photo: "assets/claudia-castano.jpg",
    phone: "(239) 290-4862",
    email: "claudiacv733@gmail.com"
  },
  {
    name: "Claudia Escalona",
    role: "Sales Associate",
    photo: "assets/claudia-escalona.jpg",
    phone: "(813) 951-0348",
    email: "claudiaescalona51@gmail.com"
  },
  {
    name: "Dairi Cárdenas",
    role: "Sales Associate",
    photo: "assets/dairi-cardenas.jpg",
    phone: "(239) 296-6126",
    email: "dairicardenas0420@gmail.com"
  },
  {
    name: "Daniela Santander",
    role: "Sales Associate",
    photo: "assets/daniela-santander.jpg",
    phone: "(239) 980-8073",
    email: "santander.flrealty@gmail.com"
  },
  {
    name: "Dennys Duran",
    role: "Sales Associate",
    photo: "assets/dennys-duran.jpg",
    phone: "(239) 296-1985",
    email: "dennys26realtor@gmail.com"
  },
  {
    name: "Danielle Blanco",
    role: "Sales Associate",
    photo: "assets/danielle-blanco.jpg",
    phone: "(239) 821-6514",
    email: "dblancorealtor@gmail.com"
  },
  {
    name: "Eliany Blanco",
    role: "Sales Associate",
    photo: "assets/eliany-blanco.jpg",
    phone: "(239) 682-8483",
    email: "blancoeliany@gmail.com"
  },
  {
    name: "Eliany Hernandez",
    role: "Sales Associate",
    photo: "assets/eliany-hernandez.jpg",
    phone: "(239) 821-1028",
    email: "elianyhernandez97@yahoo.com"
  },
  {
    name: "Erianny Del Río",
    role: "Sales Associate",
    photo: "assets/erianny-del-rio.jpg",
    phone: "(239) 234-8399",
    email: "eriannydelrio@gmail.com"
  },
  {
    name: "Danyara Estefano",
    role: "Sales Associate",
    photo: "assets/danyara-estefano.jpg",
    phone: "(239) 920-3672",
    email: "danyaraestefano@icloud.com"
  },
  {
    name: "Geisy Rodríguez",
    role: "Sales Associate",
    photo: "assets/geisy-rodriguez.png",
    phone: "(786) 304-7825",
    email: "geisyrealestate@gmail.com"
  },
  {
    name: "Genesis Belalcazar",
    role: "Sales Associate",
    photo: "assets/genesis-belalcazar.jpg",
    phone: "(407) 929-3919",
    email: "gen.mrealtor@gmail.com"
  },
  {
    name: "Isaura Del Valle",
    role: "Sales Associate",
    photo: "assets/isaura-del-valle.jpg",
    phone: "(239) 285-8877",
    email: "isa.delvalle26@gmail.com"
  },
  {
    name: "Jairo Jimenez",
    role: "Sales Associate",
    photo: "assets/jairo-jimenez.jpg",
    phone: "(239) 227-5156",
    email: "jairo@jairo.realtor"
  },
  {
    name: "Jasmine Mendez",
    role: "Sales Associate",
    photo: "assets/jasmine-mendez.png",
    phone: "(239) 381-0553",
    email: "jasmendezrealtor@gmail.com"
  },
  {
    name: "Julienne Millet",
    role: "Sales Associate",
    photo: "assets/julienne-millet.jpg",
    phone: "(239) 238-3251",
    email: "juliemilletrealtor@gmail.com"
  },
  {
    name: "Luz Zapata",
    role: "Sales Associate",
    photo: "assets/luz-zapata.jpg",
    phone: "(239) 944-1081",
    email: "aide410@hotmail.com"
  },
  {
    name: "Miossotys Espinosa",
    role: "Sales Associate",
    photo: "assets/miossotys-espinosa.jpg",
    phone: "(239) 293-7728",
    email: "mioespinosa@earthlink.net"
  },
  {
    name: "Nayara Izquierdo",
    role: "Sales Associate",
    photo: "assets/nayara-izquierdo.png",
    phone: "(941) 577-9010",
    email: "nayaranancyi@gmail.com",
    website: "https://nayarahomesfl.com"
  },
  {
    name: "Nicole Ramos",
    role: "Sales Associate",
    photo: "assets/nicole-ramos.png",
    phone: "(239) 470-9904",
    email: "nikkioliva@aol.com"
  },
  {
    name: "Raquel Caballero",
    role: "Sales Associate",
    photo: "assets/raquel-caballero.jpg",
    phone: "(561) 667-4903",
    email: "raquel-caballero@live.com"
  },
  {
    name: "Ronald García",
    role: "Sales Associate",
    photo: "assets/ronald-garcia.jpg",
    phone: "(239) 315-0702",
    email: "garcia.sales.rent@gmail.com"
  },
  {
    name: "Rosaine Verdecia",
    role: "Sales Associate",
    photo: "assets/rosaine-verdecia.png",
    phone: "(813) 381-8376",
    email: "verdeciarosaine@gmail.com"
  },
  {
    name: "Sharon Quine",
    role: "Sales Associate",
    photo: "assets/sharon-quine.jpg",
    phone: "(239) 910-3854",
    email: "quinerealty@gmail.com"
  },
  {
    name: "Wendy Luis",
    role: "Sales Associate",
    photo: "assets/wendy-luis.jpg",
    phone: "(239) 451-9476",
    email: "wendymartinez9409@yahoo.com"
  },
  {
    name: "Yamila Aguinaga",
    role: "Sales Associate",
    photo: "assets/yamila-aguinaga.png",
    phone: "(786) 491-3203",
    email: "yamilaaguinaga@kw.com"
  },
  {
    name: "Kilsi Jimenez",
    role: "Sales Associate",
    photo: "assets/kilsi-jimenez.jpg",
    phone: "(862) 213-4643",
    email: "kjkj3030@gmail.com"
  },
  {
    name: "Yarisel Acosta",
    role: "Sales Associate",
    photo: "assets/yarisel-acosta.jpg",
    phone: "(239) 529-0184",
    email: "reliableagent240@gmail.com"
  },
  {
    name: "Yarisleydis Beaujardin",
    role: "Sales Associate",
    photo: "assets/yarisleydis-beaujardin.jpg",
    phone: "(239) 703-4985",
    email: "homeswithyari@gmail.com"
  },
  {
    name: "Yenisleidy Calleiro",
    role: "Sales Associate",
    photo: "assets/yenisleidy-calleiro.png",
    phone: "(239) 600-5947",
    email: "yenicalleiro@yahoo.es"
  },
  {
    name: "Yilian Almeida",
    role: "Sales Associate",
    photo: "assets/yilian-almeida.png",
    phone: "(239) 285-5226",
    email: "yilianalmeidarealtor@gmail.com"
  },
  {
    name: "Maribel Rodríguez",
    role: "Sales Associate",
    photo: "assets/maribel-rodriguez.jpg",
    phone: "(239) 287-1153",
    email: "maribel.sellsnaples@gmail.com"
  },
  {
    name: "Sunel Rodríguez",
    role: "Sales Associate",
    photo: "assets/sunel-rodriguez.jpg",
    phone: "(239) 398-6690",
    email: "sunelrodriguez04@gmail.com"
  },
  {
    name: "Maria Mejia",
    role: "Sales Associate",
    photo: "assets/maria-mejia.jpeg",
    phone: "(239) 219-2739",
    email: "lmejia@arbortracenaples.com"
  }
];

const agentGrid = document.querySelector(".agent-grid");
const agentTemplate = document.querySelector("#agent-card-template");

agentProfiles.forEach((agent) => {
  const card = agentTemplate.content.cloneNode(true);
  const photo = card.querySelector(".agent-photo");
  const phone = card.querySelector(".agent-phone");
  const email = card.querySelector(".agent-email");
  const website = card.querySelector(".agent-website");

  if (agent.photo) {
    if (agent.photoSrcset) {
      photo.sizes = "200px";
      photo.srcset = agent.photoSrcset;
    }
    photo.src = agent.photo;
    photo.alt = agent.name;
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "agent-photo";
    placeholder.setAttribute("aria-hidden", "true");
    photo.replaceWith(placeholder);
  }
  card.querySelector(".agent-name").textContent = agent.name;
  card.querySelector(".agent-role").textContent = agent.role;
  phone.href = `tel:${agent.phone.replace(/[^\d+]/g, "")}`;
  phone.textContent = agent.phone;
  email.href = `mailto:${agent.email}`;
  email.textContent = agent.email;

  if (agent.website) {
    website.href = agent.website;
  } else {
    website.remove();
  }

  agentGrid.append(card);
});

if (agentProfiles.length > 0) {
  document.querySelector("#agents .section-note").hidden = true;
}
