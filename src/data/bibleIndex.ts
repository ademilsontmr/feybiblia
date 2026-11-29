/** Canon protestante (66 libros) — número de capítulos; texto: Reina-Valera 1909 (dominio público). */
export type BibleTestament = "old" | "new";

export type BibleBookMeta = {
  slug: string;
  name: string;
  testament: BibleTestament;
  chapters: number;
};

export const BIBLE_BOOK_ORDER: string[] = [
  "genesis",
  "exodo",
  "levitico",
  "numeros",
  "deuteronomio",
  "josue",
  "jueces",
  "rut",
  "1-samuel",
  "2-samuel",
  "1-reyes",
  "2-reyes",
  "1-cronicas",
  "2-cronicas",
  "esdras",
  "nehemias",
  "ester",
  "job",
  "salmos",
  "proverbios",
  "eclesiastes",
  "cantares",
  "isaias",
  "jeremias",
  "lamentaciones",
  "ezequiel",
  "daniel",
  "oseas",
  "joel",
  "amos",
  "abdias",
  "jonas",
  "miqueas",
  "nahum",
  "habacuc",
  "sofonias",
  "hageo",
  "zacarias",
  "malaquias",
  "mateo",
  "marcos",
  "lucas",
  "juan",
  "hechos",
  "romanos",
  "1-corintios",
  "2-corintios",
  "galatas",
  "efesios",
  "filipenses",
  "colosenses",
  "1-tesalonicenses",
  "2-tesalonicenses",
  "1-timoteo",
  "2-timoteo",
  "tito",
  "filemon",
  "hebreos",
  "santiago",
  "1-pedro",
  "2-pedro",
  "1-juan",
  "2-juan",
  "3-juan",
  "judas",
  "apocalipsis"
];

export const BIBLE_BOOKS: Record<string, BibleBookMeta> = {
  "genesis": {
    "slug": "genesis",
    "name": "Génesis",
    "testament": "old",
    "chapters": 50
  },
  "exodo": {
    "slug": "exodo",
    "name": "Éxodo",
    "testament": "old",
    "chapters": 40
  },
  "levitico": {
    "slug": "levitico",
    "name": "Levítico",
    "testament": "old",
    "chapters": 27
  },
  "numeros": {
    "slug": "numeros",
    "name": "Números",
    "testament": "old",
    "chapters": 36
  },
  "deuteronomio": {
    "slug": "deuteronomio",
    "name": "Deuteronomio",
    "testament": "old",
    "chapters": 34
  },
  "josue": {
    "slug": "josue",
    "name": "Josué",
    "testament": "old",
    "chapters": 24
  },
  "jueces": {
    "slug": "jueces",
    "name": "Jueces",
    "testament": "old",
    "chapters": 21
  },
  "rut": {
    "slug": "rut",
    "name": "Rut",
    "testament": "old",
    "chapters": 4
  },
  "1-samuel": {
    "slug": "1-samuel",
    "name": "1 Samuel",
    "testament": "old",
    "chapters": 31
  },
  "2-samuel": {
    "slug": "2-samuel",
    "name": "2 Samuel",
    "testament": "old",
    "chapters": 24
  },
  "1-reyes": {
    "slug": "1-reyes",
    "name": "1 Reyes",
    "testament": "old",
    "chapters": 22
  },
  "2-reyes": {
    "slug": "2-reyes",
    "name": "2 Reyes",
    "testament": "old",
    "chapters": 25
  },
  "1-cronicas": {
    "slug": "1-cronicas",
    "name": "1 Crónicas",
    "testament": "old",
    "chapters": 29
  },
  "2-cronicas": {
    "slug": "2-cronicas",
    "name": "2 Crónicas",
    "testament": "old",
    "chapters": 36
  },
  "esdras": {
    "slug": "esdras",
    "name": "Esdras",
    "testament": "old",
    "chapters": 10
  },
  "nehemias": {
    "slug": "nehemias",
    "name": "Nehemías",
    "testament": "old",
    "chapters": 13
  },
  "ester": {
    "slug": "ester",
    "name": "Ester",
    "testament": "old",
    "chapters": 10
  },
  "job": {
    "slug": "job",
    "name": "Job",
    "testament": "old",
    "chapters": 42
  },
  "salmos": {
    "slug": "salmos",
    "name": "Salmos",
    "testament": "old",
    "chapters": 150
  },
  "proverbios": {
    "slug": "proverbios",
    "name": "Proverbios",
    "testament": "old",
    "chapters": 31
  },
  "eclesiastes": {
    "slug": "eclesiastes",
    "name": "Eclesiastés",
    "testament": "old",
    "chapters": 12
  },
  "cantares": {
    "slug": "cantares",
    "name": "Cantares",
    "testament": "old",
    "chapters": 8
  },
  "isaias": {
    "slug": "isaias",
    "name": "Isaías",
    "testament": "old",
    "chapters": 66
  },
  "jeremias": {
    "slug": "jeremias",
    "name": "Jeremías",
    "testament": "old",
    "chapters": 52
  },
  "lamentaciones": {
    "slug": "lamentaciones",
    "name": "Lamentaciones",
    "testament": "old",
    "chapters": 5
  },
  "ezequiel": {
    "slug": "ezequiel",
    "name": "Ezequiel",
    "testament": "old",
    "chapters": 48
  },
  "daniel": {
    "slug": "daniel",
    "name": "Daniel",
    "testament": "old",
    "chapters": 12
  },
  "oseas": {
    "slug": "oseas",
    "name": "Oseas",
    "testament": "old",
    "chapters": 14
  },
  "joel": {
    "slug": "joel",
    "name": "Joel",
    "testament": "old",
    "chapters": 3
  },
  "amos": {
    "slug": "amos",
    "name": "Amós",
    "testament": "old",
    "chapters": 9
  },
  "abdias": {
    "slug": "abdias",
    "name": "Abdías",
    "testament": "old",
    "chapters": 1
  },
  "jonas": {
    "slug": "jonas",
    "name": "Jonás",
    "testament": "old",
    "chapters": 4
  },
  "miqueas": {
    "slug": "miqueas",
    "name": "Miqueas",
    "testament": "old",
    "chapters": 7
  },
  "nahum": {
    "slug": "nahum",
    "name": "Nahúm",
    "testament": "old",
    "chapters": 3
  },
  "habacuc": {
    "slug": "habacuc",
    "name": "Habacuc",
    "testament": "old",
    "chapters": 3
  },
  "sofonias": {
    "slug": "sofonias",
    "name": "Sofonías",
    "testament": "old",
    "chapters": 3
  },
  "hageo": {
    "slug": "hageo",
    "name": "Hageo",
    "testament": "old",
    "chapters": 2
  },
  "zacarias": {
    "slug": "zacarias",
    "name": "Zacarías",
    "testament": "old",
    "chapters": 14
  },
  "malaquias": {
    "slug": "malaquias",
    "name": "Malaquías",
    "testament": "old",
    "chapters": 4
  },
  "mateo": {
    "slug": "mateo",
    "name": "Mateo",
    "testament": "new",
    "chapters": 28
  },
  "marcos": {
    "slug": "marcos",
    "name": "Marcos",
    "testament": "new",
    "chapters": 16
  },
  "lucas": {
    "slug": "lucas",
    "name": "Lucas",
    "testament": "new",
    "chapters": 24
  },
  "juan": {
    "slug": "juan",
    "name": "Juan",
    "testament": "new",
    "chapters": 21
  },
  "hechos": {
    "slug": "hechos",
    "name": "Hechos",
    "testament": "new",
    "chapters": 28
  },
  "romanos": {
    "slug": "romanos",
    "name": "Romanos",
    "testament": "new",
    "chapters": 16
  },
  "1-corintios": {
    "slug": "1-corintios",
    "name": "1 Corintios",
    "testament": "new",
    "chapters": 16
  },
  "2-corintios": {
    "slug": "2-corintios",
    "name": "2 Corintios",
    "testament": "new",
    "chapters": 13
  },
  "galatas": {
    "slug": "galatas",
    "name": "Gálatas",
    "testament": "new",
    "chapters": 6
  },
  "efesios": {
    "slug": "efesios",
    "name": "Efesios",
    "testament": "new",
    "chapters": 6
  },
  "filipenses": {
    "slug": "filipenses",
    "name": "Filipenses",
    "testament": "new",
    "chapters": 4
  },
  "colosenses": {
    "slug": "colosenses",
    "name": "Colosenses",
    "testament": "new",
    "chapters": 4
  },
  "1-tesalonicenses": {
    "slug": "1-tesalonicenses",
    "name": "1 Tesalonicenses",
    "testament": "new",
    "chapters": 5
  },
  "2-tesalonicenses": {
    "slug": "2-tesalonicenses",
    "name": "2 Tesalonicenses",
    "testament": "new",
    "chapters": 3
  },
  "1-timoteo": {
    "slug": "1-timoteo",
    "name": "1 Timoteo",
    "testament": "new",
    "chapters": 6
  },
  "2-timoteo": {
    "slug": "2-timoteo",
    "name": "2 Timoteo",
    "testament": "new",
    "chapters": 4
  },
  "tito": {
    "slug": "tito",
    "name": "Tito",
    "testament": "new",
    "chapters": 3
  },
  "filemon": {
    "slug": "filemon",
    "name": "Filemón",
    "testament": "new",
    "chapters": 1
  },
  "hebreos": {
    "slug": "hebreos",
    "name": "Hebreos",
    "testament": "new",
    "chapters": 13
  },
  "santiago": {
    "slug": "santiago",
    "name": "Santiago",
    "testament": "new",
    "chapters": 5
  },
  "1-pedro": {
    "slug": "1-pedro",
    "name": "1 Pedro",
    "testament": "new",
    "chapters": 5
  },
  "2-pedro": {
    "slug": "2-pedro",
    "name": "2 Pedro",
    "testament": "new",
    "chapters": 3
  },
  "1-juan": {
    "slug": "1-juan",
    "name": "1 Juan",
    "testament": "new",
    "chapters": 5
  },
  "2-juan": {
    "slug": "2-juan",
    "name": "2 Juan",
    "testament": "new",
    "chapters": 1
  },
  "3-juan": {
    "slug": "3-juan",
    "name": "3 Juan",
    "testament": "new",
    "chapters": 1
  },
  "judas": {
    "slug": "judas",
    "name": "Judas",
    "testament": "new",
    "chapters": 1
  },
  "apocalipsis": {
    "slug": "apocalipsis",
    "name": "Apocalipsis",
    "testament": "new",
    "chapters": 22
  }
};

export const BIBLE_TRANSLATION_LABEL = "RV1909";
export const BIBLE_TRANSLATION_NAME = "Reina-Valera 1909";
