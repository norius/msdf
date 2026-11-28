import afro from "@/assets/afro.jpg";
import dancehall from "@/assets/dancehall.jpg";
import commerciale from "@/assets/commerciale.jpg";
import caraibico from "@/assets/caraibico.jpg";
import vogueing from "@/assets/vogueing.jpg";
import heels from "@/assets/heels.jpg";
import hiphop from "@/assets/hiphop.jpg";
import modern from "@/assets/modern.jpg";
import contemporary from "@/assets/contemporary.jpg";
import ladystyle from "@/assets/ladystyle.jpg";
import country from "@/assets/country.jpg";
import latinbaby from "@/assets/latinbaby.jpg";
import ballet from "@/assets/ballet.jpg";

// Docenti con foto dedicata
import marcostra from "@/assets/marcostra.jpeg";
import teresa from "@/assets/teresa.jpeg";
import kumo from "@/assets/kumo.jpeg";
import ventrella from "@/assets/ventrella.jpeg";
import cristina from "@/assets/cristina.jpeg";
import teddy from "@/assets/teddy.jpeg";
import edoardo from "@/assets/edoardo.jpeg";
import carolina from "@/assets/carolina.jpeg";
import emy from "@/assets/emy.jpeg";
import emyCrew from "@/assets/emyCrew.jpeg";
import francesca from "@/assets/francesca.jpeg";
import ronald from "@/assets/ronald.jpeg";
import sofiaderivi from "@/assets/sofiaderivi.jpeg";
import nady from "@/assets/nady.jpeg";
import missglo from "@/assets/missglo.jpeg";
import eliana from "@/assets/eliana.jpeg";
import silvia from "@/assets/silvia.jpeg";
import spedix from "@/assets/spedix.jpeg";
import scotti from "@/assets/scotti.jpeg";
import nicolo from "@/assets/nicolo.jpeg";

export type Lesson = {
  time: string;
  course: string;
  room: string;
  teacher: string;
  level: string;
};

export const days = ["Lunedì", "Martedì", "Mercoledì", "Giovedì"] as const;
export type Day = (typeof days)[number];

export const schedule: Record<Day, Lesson[]> = {
  Lunedì: [
    {
      time: "16:15 - 17:00",
      course: "Baby Ballet (3-5)",
      room: "Sala 1",
      teacher: "Cri",
      level: "Principianti",
    },
    {
      time: "17:00 - 18:00",
      course: "Commercial Baby (8-11)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "USA Crew",
    },
    {
      time: "18:00 - 19:00",
      course: "Streetdance (10+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Top Crew",
    },
    {
      time: "19:00 - 20:00",
      course: "Open Class",
      room: "Sala 1",
      teacher: "Guest Teacher",
      level: "Open",
    },
    {
      time: "20:00 - 21:00",
      course: "Vogueing (14+)",
      room: "Sala 1",
      teacher: "Spedix",
      level: "Open",
    },
    {
      time: "20:00 - 21:00",
      course: "Reggaeton (14+)",
      room: "Sala 2",
      teacher: "Ronald",
      level: "Principianti",
    },
    {
      time: "21:00 - 22:00",
      course: "Donne Alla Riscossa (18+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Open",
    },
    {
      time: "21:00 - 22:00",
      course: "Hip Hop Choreography (14+)",
      room: "Sala 2",
      teacher: "Kumo",
      level: "Open",
    },
  ],
  Martedì: [
    {
      time: "17:30 - 18:30",
      course: "Afro Young (8+)",
      room: "Sala 1",
      teacher: "Sofia Derivi",
      level: "Open",
    },
    {
      time: "18:30 - 19:30",
      course: "Commercial Avanzato (14+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Queen Crew",
    },
    {
      time: "19:30 - 20:30",
      course: "Commercial (16+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Royal Crew",
    },
    {
      time: "19:30 - 20:30",
      course: "Commercial (14+)",
      room: "Sala 2",
      teacher: "Edoardo",
      level: "Principianti",
    },
    {
      time: "20:30 - 21:30",
      course: "Dancehall (14+)",
      room: "Sala 1",
      teacher: "Alice La Scotti",
      level: "Open",
    },
    {
      time: "20:30 - 21:30",
      course: "Heels Stiletto (14+)",
      room: "Sala 2",
      teacher: "Sofia Ventrella",
      level: "Open",
    },
    {
      time: "21:30 - 22:30",
      course: "Commercial Avanzato (17+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Wild Mama's",
    },
    {
      time: "21:30 - 22:30",
      course: "Country (16+)",
      room: "Sala 2",
      teacher: "Silvia",
      level: "Open",
    },
  ],
  Mercoledì: [
    {
      time: "17:30 - 18:30",
      course: "Commercial (12-15)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Urban Lions",
    },
    { time: "18:30 - 19:30", course: "Afro (14+)", room: "Sala 1", teacher: "Nady", level: "Open" },
    {
      time: "19:30 - 20:30",
      course: "Commercial (16+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Superior",
    },
    {
      time: "19:30 - 20:30",
      course: "Pilates",
      room: "Sala 2",
      teacher: "Francesca",
      level: "Open",
    },
    {
      time: "20:30 - 21:30",
      course: "Commercial (18+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "BG Power",
    },
  ],
  Giovedì: [
    {
      time: "17:30 - 18:30",
      course: "Ballet (6-12)",
      room: "Sala 1",
      teacher: "Gloria",
      level: "Principianti",
    },
    {
      time: "18:30 - 19:30",
      course: "Commercial (14+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Queen Crew",
    },
    {
      time: "18:30 - 19:30",
      course: "Latin Baby (6-12)",
      room: "Sala 2",
      teacher: "Eliana",
      level: "Principianti",
    },
    { time: "19:30 - 20:30", course: "Heels (14+)", room: "Sala 1", teacher: "Emy", level: "Open" },
    {
      time: "19:30 - 20:30",
      course: "Modern (14+)",
      room: "Sala 2",
      teacher: "Carolina",
      level: "Open",
    },
    {
      time: "20:30 - 21:30",
      course: "Latin Dance (18+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Choreography",
    },
    {
      time: "20:30 - 21:30",
      course: "Salsa & Bachata (18+)",
      room: "Sala 2",
      teacher: "Emy Crew",
      level: "Open",
    },
    {
      time: "21:30 - 22:30",
      course: "Commercial Avanzato (17+)",
      room: "Sala 1",
      teacher: "Marco Stra",
      level: "Wild Mama's",
    },
    {
      time: "21:30 - 22:30",
      course: "Ladystyle (14+)",
      room: "Sala 2",
      teacher: "Emy",
      level: "Open",
    },
  ],
};

export const disciplines = [
  {
    name: "Commercial",
    image: commerciale,
    description: "Stile energico e performativo ispirato a videoclip, concerti e grandi palchi.",
    levels: ["Open", "Crew", "Avanzato"],
  },
  {
    name: "Hip Hop",
    image: hiphop,
    description:
      "Groove, musicalità e tecnica della cultura urban, tra fondamentali e contaminazioni.",
    levels: ["Kids", "Open", "Avanzato"],
  },
  {
    name: "Modern",
    image: modern,
    description: "Danza dinamica ed espressiva che unisce tecnica, fluidità e interpretazione.",
    levels: ["Open", "Tecnica"],
  },
  {
    name: "Vogueing",
    image: vogueing,
    description:
      "Stile iconico della ballroom culture, fatto di pose, linee, attitude ed espressività.",
    levels: ["Ballroom", "Open"],
  },
  {
    name: "Afro",
    image: afro,
    description:
      "Energia, ritmo e groove attraverso movimenti e contaminazioni delle danze africane.",
    levels: ["Open", "Groove"],
  },
  {
    name: "Heels",
    image: heels,
    description:
      "Tecnica sui tacchi che sviluppa linee, controllo, eleganza, sensualità e sicurezza.",
    levels: ["Open", "Tacchi"],
  },
  {
    name: "Ladystyle",
    image: ladystyle,
    description: "Femminilità, eleganza e musicalità attraverso movimenti sensuali e coordinati.",
    levels: ["Open", "Femminilità"],
  },
  {
    name: "Salsa & Bachata",
    image: caraibico,
    description: "Ritmi caraibici, tecnica di coppia, musicalità e divertimento.",
    levels: ["Coppia", "Open"],
  },
  {
    name: "Modern Contemporary",
    image: contemporary,
    description: "Fusione tra modern e contemporaneo, con fluidità, dinamica ed espressività.",
    levels: ["Open", "Espressivo"],
  },
  {
    name: "Country",
    image: country,
    description:
      "Coreografie coinvolgenti ispirate alla line dance e alla tradizione country americana.",
    levels: ["Line Dance", "Open"],
  },
  {
    name: "Latin Baby",
    image: latinbaby,
    description: "Primi passi nei ritmi latini attraverso musica, gioco e semplici coreografie.",
    levels: ["Baby (3-6)", "Kids"],
  },
  {
    name: "Afro Baby",
    image: afro,
    description: "Ritmo, energia e coordinazione con movimenti afro pensati per i più piccoli.",
    levels: ["Baby", "Kids"],
  },
  {
    name: "Ballet",
    image: ballet,
    description:
      "Tecnica classica per sviluppare postura, eleganza, controllo, coordinazione e disciplina.",
    levels: ["Classico", "Tutti i livelli"],
  },
  {
    name: "Dancehall",
    image: dancehall,
    description:
      "Stile giamaicano energico e potente, caratterizzato da groove, attitude e passi specifici.",
    levels: ["Open", "Attitude"],
  },
  {
    name: "Latin Dance",
    image: caraibico,
    description:
      "Ritmi e contaminazioni latine trasformati in coreografie dinamiche e coinvolgenti.",
    levels: ["Open", "Latino"],
  },
  {
    name: "Donne alla Riscossa",
    image: ladystyle,
    description:
      "Un corso dedicato alle donne per ballare, divertirsi e riscoprire sicurezza, energia e femminilità.",
    levels: ["Donne", "Open"],
  },
];

export type StaffRole = "Scuola" | "Accademia";

export type StaffMember = {
  name: string;
  image: string;
  styles: string;
  bio: string;
  tags: StaffRole[];
};

export const staff: StaffMember[] = [
  {
    name: "Marco Stra",
    image: marcostra,
    styles: "Commercial · Hip-Hop",
    bio: "Fondatore e direttore artistico di MS Dance Factory e MSDF Academy. Coreografo e performer di riferimento nel settore.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Teresa Ferrari",
    image: teresa,
    styles: "Heels Technique",
    bio: "Docente d'eccellenza per lo studio della tecnica pura, dell'allineamento posturale e dell'impostazione sui tacchi per performer.",
    tags: ["Accademia"],
  },
  {
    name: "Kumo",
    image: kumo,
    styles: "Contaminazione",
    bio: "Coreografo e ballerino urban di successo. Focalizzato su musicalità ad alta definizione, groove.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Sofia Ventrella",
    image: ventrella,
    styles: "Coreografico · Heels Stiletto",
    bio: "Insegnante e ballerina heels e classica. Unisce la disciplina del ballet all'attitudine e alla sensualità sui tacchi a spillo.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Cristina Brambilla",
    image: cristina,
    styles: "Ballet · Baby Ballet",
    bio: "Docente di tecnica accademica pura e propedeutica al perfezionamento tecnico per ballerini professionisti.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Nicolò",
    image: nicolo,
    styles: "Hip Hop · Foundation",
    bio: "Ballerino professionista e docente di Hip Hop Foundation. Cura foundation, isolazioni, groove profondo e attitudine da palcoscenico.",
    tags: ["Accademia"],
  },
  {
    name: "Teddy Fonzarelli",
    image: teddy,
    styles: "House",
    bio: "Pioniere della House Dance. Insegna footwork, jacking, lofting e la complessa ritmica della musica elettronica e clubbing.",
    tags: ["Accademia"],
  },
  {
    name: "Carolina Bianco",
    image: carolina,
    styles: "Modern · Contemporary",
    bio: "Insegnante di Modern Contemporary. Lavora sulla fluidità cinetica, sul floorwork e sulla profonda consapevolezza espressiva.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Emy Codebò",
    image: emy,
    styles: "Caraibico · Heels · Ladystyle",
    bio: "Docente certificata di Heels e danze caraibiche. Specialista in portamento scenico, coordinazione ritmica ed eleganza performativa.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Francesca",
    image: francesca,
    styles: "Preparazione atletica & estetica · Pilates",
    bio: "Preparatrice atletica specifica per danzatori e ballerina dancehall. Sviluppa potenza muscolare, flessibilità e tenuta scenica.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Ronald Guzman",
    image: ronald,
    styles: "Reggaeton",
    bio: "Performer ed esperto di sonorità urbane latine e caraibiche. Trasmette energia pura, dinamica di movimento e ritmo travolgente.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Sofia Derivi",
    image: sofiaderivi,
    styles: "Afroyoung",
    bio: "Ballerina professionista ed ex concorrente televisiva. Specializzata in danze africane, unisce tecnica moderna a groove tradizionale.",
    tags: ["Scuola"],
  },
  {
    name: "Spedix",
    image: spedix,
    styles: "Vogueing · Ballroom Culture",
    bio: "Mother della House of Dipstars. Riferimento per la scena Ballroom e Vogueing, guida i ballerini in performance, posato ed attitude scenica.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Alice La Scotti",
    image: scotti,
    styles: "Dancehall",
    bio: "Ballerina ed insegnante di Dancehall. Porta in sala l'energia autentica giamaicana, steps iconici, flow e la cultura originale della street dance caraibica.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Edoardo Bottigelli",
    image: edoardo,
    styles: "Commercial Beginners",
    bio: "Ballerino professionista per produzioni video e live. Le sue lezioni uniscono precisione tecnica ed espressività da videoclip.",
    tags: ["Scuola"],
  },
  {
    name: "Nady",
    image: nady,
    styles: "Afro",
    bio: "Esperta di danze tradizionali africane ed afrobeats. Un viaggio intenso e liberatorio nel ritmo e nella cultura afro.",
    tags: ["Scuola", "Accademia"],
  },
  {
    name: "Gloria",
    image: missglo,
    styles: "Ballet Young",
    bio: "Insegnante diplomata in danza classica. Cura la formazione propedeutica e accademica dei più giovani con rigore e dolcezza.",
    tags: ["Scuola"],
  },
  {
    name: "Eliana",
    image: eliana,
    styles: "Latin Baby",
    bio: "Specializzata nelle danze caraibiche per bambini. Introduce i piccoli allievi ai ritmi latini attraverso il gioco e la coordinazione.",
    tags: ["Scuola"],
  },
  {
    name: "Emy Crew",
    image: emyCrew,
    styles: "Caraibico · Show Dance",
    bio: "Corpo di ballo e gruppo coreografico diretto da Emy Codebò. Eleganza, ritmi latini, sincronia e presenza scenica sul palcoscenico.",
    tags: ["Scuola"],
  },
  {
    name: "Silvia",
    image: silvia,
    styles: "Country",
    bio: "Insegnante qualificata di danza country western. Conduce le lezioni di Country Line Dance con ritmo, energia e socializzazione.",
    tags: ["Scuola"],
  },
];

export const academyTeachers = staff.filter((t) => t.tags.includes("Accademia"));

export const accademiaYears = ["Primo Anno", "Secondo Anno"] as const;
export type AccademiaYear = (typeof accademiaYears)[number];

export const accademiaDays = ["Lunedì", "Martedì", "Mercoledì", "Giovedì"] as const;
export type AccademiaDay = (typeof accademiaDays)[number];

export type AccademiaLesson = {
  time: string;
  subject: string;
  room?: string;
  teacher: string;
  optional?: boolean;
};

export const accademiaSchedule: Record<
  AccademiaYear,
  Partial<Record<AccademiaDay, AccademiaLesson[]>>
> = {
  "Primo Anno": {
    Martedì: [
      { time: "15:30 - 16:30", subject: "HOUSE", teacher: "Claudia" },
      { time: "16:30 - 17:30", subject: "DANCEHALL", teacher: "Alice La Scotti" },
      { time: "17:30 - 18:30", subject: "pausa", teacher: "" },
      { time: "18:30 - 19:30", subject: "GUEST CLASS", teacher: "" },
      { time: "19:30 - 20:30", subject: "COMMERCIAL", teacher: "Marco Stra" },
    ],
    Mercoledì: [
      { time: "15:30 - 16:30", subject: "BALLET", teacher: "Cristina" },
      { time: "16:30 - 17:30", subject: "AFRO", teacher: "Nady" },
      { time: "17:30 - 18:30", subject: "pausa", teacher: "" },
      { time: "18:30 - 19:30", subject: "HEELS TECHNIQUE 👠", teacher: "Teresa Ferrari" },
      { time: "19:30 - 20:30", subject: "COMMERCIAL", teacher: "Marco Stra" },
    ],
    Giovedì: [
      { time: "15:30 - 16:30", subject: "VOGUEING", teacher: "Spedix" },
      { time: "16:30 - 17:30", subject: "HIP HOP", teacher: "Nicolò" },
      { time: "17:30 - 18:30", subject: "HEELS 👠", teacher: "Sofia Ventrella" },
      { time: "18:30 - 19:30", subject: "pausa", teacher: "" },
      { time: "19:30 - 20:30", subject: "MODERN", teacher: "Carolina", optional: true },
      { time: "20:30 - 21:30", subject: "LATIN 👥", teacher: "Emy", optional: true },
      { time: "21:30 - 22:30", subject: "LADYSTYLE 👠", teacher: "Emy", optional: true },
    ],
  },
  "Secondo Anno": {
    Lunedì: [
      { time: "16:30 - 17:30", subject: "HEELS 👠", teacher: "Sofia Ventrella" },
      { time: "17:30 - 18:30", subject: "HOUSE", teacher: "Teddy" },
      { time: "18:30 - 19:30", subject: "VOGUEING", teacher: "Spedix" },
      { time: "20:00 - 21:00", subject: "REGGAETON", teacher: "Ronald", optional: true },
      { time: "21:00 - 22:00", subject: "HIP HOP CONTAMINATO", teacher: "Kumo", optional: true },
    ],
    Martedì: [
      { time: "16:15 - 17:15", subject: "HIP HOP FOUNDATION", teacher: "Nicolò" },
      { time: "17:30 - 18:30", subject: "DANCEHALL", teacher: "Alice La Scotti" },
      { time: "18:30 - 19:30", subject: "GUEST CLASS", teacher: "" },
      { time: "19:30 - 20:30", subject: "COMMERCIAL", teacher: "Marco Stra" },
    ],
    Mercoledì: [
      { time: "16:30 - 17:30", subject: "BALLET", teacher: "Cry" },
      { time: "17:30 - 18:30", subject: "AFRO", teacher: "Nady" },
      { time: "18:30 - 19:30", subject: "pausa", teacher: "" },
      { time: "19:30 - 20:30", subject: "COMMERCIAL", teacher: "Marco Stra" },
      { time: "20:30 - 22:00", subject: "HEELS 👠", teacher: "Teresa Ferrari" },
    ],
    Giovedì: [
      { time: "19:30 - 20:30", subject: "MODERN", teacher: "Carolina", optional: true },
      { time: "20:30 - 21:30", subject: "LATIN 👥", teacher: "Emy", optional: true },
      { time: "21:30 - 22:30", subject: "LADYSTYLE 👠", teacher: "Emy", optional: true },
    ],
  },
};
