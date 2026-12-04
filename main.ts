// Cerita Pendek Terbaik untuk Animasi AI
// Entry: a single short story in Indonesian, written to be animated by AI.
// The program writes the story to /output/entry.txt (1-1000 characters, UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";

const story = `Nenek Mina menenun awan. Setiap subuh ia memanjat bukit dengan alat tenun kayu warisan ibunya, menarik benang-benang kabut yang tersangkut di antara pohon pinus, lalu menenunnya menjadi bentuk: awan gajah untuk anak-anak, awan payung untuk petani yang takut hujan. Suatu pagi, cucunya, Raka, yang mengenal dunia lewat suara dan sentuhan, bertanya, "Nek, laut itu seperti apa?" Mina terdiam. Laut terlalu jauh untuk kaki tuanya. Malam itu ia menenun sampai jemarinya berdarah: awan raksasa berbentuk paus biru, ekornya menjulang, matanya dari bintang pagi. Saat fajar, bayangan paus itu melintas di atas atap-atap desa, lalu paus itu menangis hujan. Raka mengangkat wajahnya, merasakan tetes pertama jatuh di pipinya, dan tertawa. "Aku melihatnya, Nek. Laut datang ke sini." Mina memeluk cucunya erat, dan untuk pertama kalinya, ia tidak menenun awan—ia menenun langit.`;

const outPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, story, "utf8");
console.log(`Wrote ${story.length} characters to ${outPath}`);
