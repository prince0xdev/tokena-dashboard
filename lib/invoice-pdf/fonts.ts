import type { jsPDF } from "jspdf";

const FILES = { normal: "MonaSans-Regular.ttf", bold: "MonaSans-SemiBold.ttf" };

async function read(file: string) {
  const answer = await fetch(`/fonts/${file}`);
  if (!answer.ok) throw new Error(`Font ${file}: ${answer.status}`);
  const bytes = new Uint8Array(await answer.arrayBuffer());
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return text;
}

/** Puts the font of the site in the document. */
export async function addFonts(doc: jsPDF) {
  await Promise.all(
    Object.entries(FILES).map(async ([style, file]) => {
      doc.addFileToVFS(file, await read(file));
      doc.addFont(file, "Mona", style);
    }),
  );
}
