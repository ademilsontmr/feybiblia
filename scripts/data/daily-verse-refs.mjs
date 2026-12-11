/**
 * Curated references for the verse of the day (one per calendar day) and the random verse.
 * Chosen to stand alone as a short, well-known text: promises, praise, prayer, wisdom and the gospel.
 * Genealogies, census lists and ritual law are left out on purpose.
 *
 * generate-scripture-pool.mjs places FIXED_DATES first, then fills the other days by taking one reference
 * from each group in turn, so a week mixes Psalms, wisdom, the Old Testament, the Gospels and the Epistles.
 * Book names must match src/data/bibleIndex.ts.
 */

/** "MM-DD" → reference (seasonal days). */
export const FIXED_DATES = {
  "01-01": "2 Corintios 5:17",
  "01-02": "Lamentaciones 3:23",
  "01-03": "Isaías 43:19",
  "02-14": "1 Corintios 13:4",
  "12-21": "Isaías 7:14",
  "12-22": "Miqueas 5:2",
  "12-23": "Mateo 1:23",
  "12-24": "Isaías 9:6",
  "12-25": "Lucas 2:11",
  "12-26": "Juan 1:14",
  "12-27": "Lucas 2:14",
  "12-31": "Salmos 90:12",
};

export const GROUPS = {
  psalms: [
    "Salmos 1:1", "Salmos 1:3", "Salmos 4:8", "Salmos 5:3", "Salmos 8:1", "Salmos 8:4", "Salmos 9:1",
    "Salmos 9:10", "Salmos 16:8", "Salmos 16:11", "Salmos 18:2", "Salmos 18:28",
    "Salmos 19:1", "Salmos 19:14", "Salmos 23:1", "Salmos 23:4", "Salmos 23:6", "Salmos 25:4",
    "Salmos 25:5", "Salmos 27:1", "Salmos 27:14", "Salmos 28:7", "Salmos 29:11", "Salmos 30:5",
    "Salmos 31:24", "Salmos 32:8", "Salmos 33:12", "Salmos 34:1", "Salmos 34:4", "Salmos 34:8",
    "Salmos 34:18", "Salmos 37:4", "Salmos 37:5", "Salmos 37:7", "Salmos 40:1", "Salmos 42:1",
    "Salmos 42:11", "Salmos 46:1", "Salmos 46:10", "Salmos 51:10", "Salmos 51:12", "Salmos 55:22",
    "Salmos 56:3", "Salmos 62:1", "Salmos 62:8", "Salmos 63:1", "Salmos 67:1", "Salmos 73:26",
    "Salmos 84:11", "Salmos 86:5", "Salmos 91:1", "Salmos 91:2", "Salmos 91:11", "Salmos 94:19",
    "Salmos 95:1", "Salmos 96:1", "Salmos 100:4", "Salmos 100:5", "Salmos 103:1", "Salmos 103:2",
    "Salmos 103:12", "Salmos 107:1", "Salmos 118:24", "Salmos 119:11", "Salmos 119:105",
    "Salmos 119:114", "Salmos 121:1", "Salmos 121:2", "Salmos 121:8", "Salmos 126:3", "Salmos 127:1",
    "Salmos 133:1", "Salmos 138:8", "Salmos 139:14", "Salmos 139:23", "Salmos 143:8",
    "Salmos 145:18", "Salmos 147:3", "Salmos 150:6", "Salmos 145:9", "Salmos 30:11", "Salmos 31:3",
    "Salmos 3:3", "Salmos 17:8", "Salmos 36:5", "Salmos 37:23", "Salmos 61:2", "Salmos 71:5", "Salmos 89:1",
    "Salmos 92:1", "Salmos 113:3", "Salmos 116:1", "Salmos 119:50", "Salmos 130:5", "Salmos 141:3",
  ],
  wisdom: [
    "Proverbios 3:5", "Proverbios 3:6", "Proverbios 3:9", "Proverbios 4:23", "Proverbios 10:12",
    "Proverbios 11:25", "Proverbios 12:25", "Proverbios 15:1", "Proverbios 16:3", "Proverbios 16:9",
    "Proverbios 17:17", "Proverbios 17:22", "Proverbios 18:10", "Proverbios 18:24", "Proverbios 19:21",
    "Proverbios 22:6", "Proverbios 27:17", "Proverbios 31:30", "Proverbios 21:21", "Proverbios 1:7",
    "Proverbios 9:10", "Eclesiastés 3:1", "Eclesiastés 3:11", "Eclesiastés 4:9", "Eclesiastés 12:13",
    "Job 19:25", "Job 42:2", "Cantares 8:7",
  ],
  oldTestament: [
    "Génesis 1:1", "Génesis 1:27", "Génesis 12:2", "Génesis 28:15", "Génesis 50:20", "Éxodo 14:14",
    "Éxodo 15:2", "Éxodo 33:14", "Números 6:24", "Números 6:25", "Números 6:26", "Deuteronomio 6:5",
    "Deuteronomio 7:9", "Deuteronomio 31:6", "Deuteronomio 31:8", "Josué 1:9", "Rut 1:16", "2 Samuel 22:31", "1 Crónicas 16:11", "1 Crónicas 16:34",
    "2 Crónicas 7:14", "2 Crónicas 16:9", "Nehemías 8:10", "Isaías 12:2", "Isaías 26:3",
    "Isaías 40:8", "Isaías 40:29", "Isaías 40:31", "Isaías 41:10", "Isaías 41:13", "Isaías 43:1",
    "Isaías 43:2", "Isaías 53:5", "Isaías 54:10", "Isaías 55:6", "Isaías 55:8", "Isaías 55:11",
    "Isaías 58:11", "Isaías 60:1", "Isaías 64:8", "Jeremías 17:7", "Jeremías 29:11", "Jeremías 29:13",
    "Jeremías 31:3", "Jeremías 32:17", "Jeremías 33:3", "Lamentaciones 3:22", "Lamentaciones 3:25",
    "Ezequiel 36:26", "Miqueas 6:8", "Nahúm 1:7", "Habacuc 3:18", "Sofonías 3:17", "Zacarías 4:6",
    "Isaías 30:15", "Joel 2:13", "Miqueas 7:18", "Malaquías 3:6",
    "Isaías 26:4", "Isaías 49:16", "Deuteronomio 33:27", "1 Samuel 2:2",
  ],
  gospels: [
    "Mateo 4:4", "Mateo 5:3", "Mateo 5:4", "Mateo 5:5", "Mateo 5:6", "Mateo 5:7", "Mateo 5:8",
    "Mateo 5:9", "Mateo 5:14", "Mateo 5:16", "Mateo 5:44", "Mateo 6:6", "Mateo 6:21", "Mateo 6:33",
    "Mateo 6:34", "Mateo 7:7", "Mateo 7:12", "Mateo 7:24", "Mateo 11:28", "Mateo 11:29", "Mateo 11:30",
    "Mateo 16:24", "Mateo 18:20", "Mateo 19:26", "Mateo 22:37", "Mateo 22:39", "Mateo 24:35",
    "Mateo 28:19", "Mateo 28:20", "Marcos 9:23", "Marcos 10:27", "Marcos 10:45", "Marcos 11:24",
    "Marcos 16:15", "Lucas 1:37", "Lucas 6:31", "Lucas 6:38", "Lucas 11:9", "Lucas 12:34",
    "Lucas 19:10", "Juan 1:1", "Juan 1:12", "Juan 3:16", "Juan 3:17", "Juan 4:24", "Juan 6:35",
    "Juan 8:12", "Juan 8:32", "Juan 8:36", "Juan 10:10", "Juan 10:11", "Juan 10:27", "Juan 11:25",
    "Juan 13:34", "Juan 13:35", "Juan 14:1", "Juan 14:6", "Juan 14:27", "Juan 15:5", "Juan 15:12",
    "Juan 15:13", "Juan 16:33", "Juan 17:17", "Juan 20:29", "Lucas 18:27", "Lucas 15:7", "Juan 6:37", "Juan 14:15",
  ],
  epistles: [
    "Hechos 1:8", "Hechos 4:12", "Hechos 16:31", "Hechos 17:28", "Hechos 20:35", "Romanos 1:16",
    "Romanos 3:23", "Romanos 5:1", "Romanos 5:8", "Romanos 6:23", "Romanos 8:1", "Romanos 8:18",
    "Romanos 8:28", "Romanos 8:31", "Romanos 8:37", "Romanos 10:9", "Romanos 10:17", "Romanos 12:1",
    "Romanos 12:2", "Romanos 12:12", "Romanos 12:21", "Romanos 15:13", "1 Corintios 2:9",
    "1 Corintios 10:13", "1 Corintios 10:31", "1 Corintios 13:7", "1 Corintios 13:13",
    "1 Corintios 15:57", "1 Corintios 15:58", "1 Corintios 16:14", "2 Corintios 4:18", "2 Corintios 5:7",
    "2 Corintios 9:7", "2 Corintios 12:9", "Gálatas 2:20", "Gálatas 5:1", "Gálatas 5:22", "Gálatas 6:2",
    "Gálatas 6:9", "Efesios 2:8", "Efesios 2:10", "Efesios 3:20", "Efesios 4:2", "Efesios 4:29",
    "Efesios 4:32", "Efesios 6:10", "Efesios 6:11", "Filipenses 1:6", "Filipenses 1:21",
    "Filipenses 2:3", "Filipenses 3:14", "Filipenses 4:4", "Filipenses 4:6", "Filipenses 4:7",
    "Filipenses 4:8", "Filipenses 4:13", "Filipenses 4:19", "Colosenses 3:2", "Colosenses 3:17",
    "Colosenses 3:23", "1 Tesalonicenses 5:11", "1 Tesalonicenses 5:16", "1 Tesalonicenses 5:17",
    "1 Tesalonicenses 5:18", "2 Tesalonicenses 3:3", "1 Timoteo 4:12", "1 Timoteo 6:6", "2 Timoteo 1:7",
    "2 Timoteo 3:16", "2 Timoteo 4:7", "Hebreos 4:16", "Hebreos 10:23", "Hebreos 11:1",
    "Hebreos 11:6", "Hebreos 12:2", "Hebreos 13:5", "Hebreos 13:8", "Santiago 1:5", "Santiago 1:17",
    "Santiago 1:19", "Santiago 1:22", "Santiago 4:7", "Santiago 4:8", "Santiago 5:16", "1 Pedro 2:9",
    "1 Pedro 4:8", "1 Pedro 5:7", "2 Pedro 3:9", "1 Juan 1:9", "1 Juan 3:1", "1 Juan 3:18",
    "1 Juan 4:7", "1 Juan 4:8", "1 Juan 4:18", "1 Juan 4:19", "1 Juan 5:14", "Apocalipsis 3:20",
    "Apocalipsis 21:4", "Apocalipsis 21:5", "Romanos 8:38", "1 Pedro 5:10", "Santiago 1:12",
    "Colosenses 3:15", "Tito 3:5", "Efesios 5:2", "Romanos 13:8", "Gálatas 6:10",
  ],
};
