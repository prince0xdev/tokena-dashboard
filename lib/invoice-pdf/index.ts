import { addFonts } from "./fonts";
import { BOTTOM, LEFT, pen, RIGHT } from "./page";

export interface Party {
  title: string;
  name: string;
  /** Email, phone and so on. */
  details: string[];
}

/** Every text is ready to print, in the language and the currency of the reader. */
export interface InvoiceSheet {
  file: string;
  title: string;
  number: string;
  from: Party;
  to: Party;
  facts: [name: string, value: string][];
  columns: [item: string, amount: string];
  item: string;
  amount: string;
  total: string;
  note: string;
}

const MIDDLE = 110;

/** Draws the invoice on an A4 page and saves it. The PDF library is only loaded here. */
export async function saveInvoice(sheet: InvoiceSheet) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  await addFonts(doc);
  doc.setProperties({ title: `${sheet.title} ${sheet.number}`, creator: "Tokena" });
  const { write, rule, logo } = pen(doc);

  logo(LEFT, 21.5, 9);
  write("Tokena", LEFT + 11.5, 28, { size: 16, bold: true });
  write(sheet.title, RIGHT, 28, { size: 22, bold: true, align: "right" });
  write(sheet.number, RIGHT, 35, { size: 10, gray: true, align: "right" });

  const party = ({ title, name, details }: Party, x: number) => {
    write(title, x, 58, { size: 9, gray: true });
    let y = write(name, x, 65, { size: 12, bold: true, width: 74 });
    for (const detail of details) y = write(detail, x, y + 0.5, { gray: true, width: 74 });
    return y;
  };
  let y = Math.max(party(sheet.from, LEFT), party(sheet.to, MIDDLE)) + 10;

  rule(y);
  const step = (RIGHT - LEFT) / sheet.facts.length;
  sheet.facts.forEach(([name, value], i) => {
    write(name, LEFT + i * step, y + 8, { size: 9, gray: true });
    write(value, LEFT + i * step, y + 14.5, { size: 11, bold: true });
  });
  rule(y + 21);

  y += 42;
  write(sheet.columns[0], LEFT, y, { size: 9, gray: true });
  write(sheet.columns[1], RIGHT, y, { size: 9, gray: true, align: "right" });
  rule(y + 4, LEFT, true);
  write(sheet.amount, RIGHT, y + 13, { size: 11, align: "right" });
  y = write(sheet.item, LEFT, y + 13, { size: 11, width: 105 }) + 2;
  rule(y);

  write(sheet.total, LEFT, y + 14, { size: 11, bold: true });
  write(sheet.amount, RIGHT, y + 14.5, { size: 18, bold: true, align: "right" });

  rule(BOTTOM - 26);
  write(sheet.note, LEFT, BOTTOM - 19, { size: 8.5, gray: true, width: 120 });
  write("tokena-alpha.vercel.app", RIGHT, BOTTOM - 19, { size: 8.5, gray: true, align: "right" });
  doc.save(sheet.file);
}
