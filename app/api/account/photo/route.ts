import { randomBytes } from "node:crypto";
import { Refusal } from "@/lib/account/check";
import { transaction } from "@/lib/server/db";
import { route } from "@/lib/server/handle";
import { readJpeg } from "@/lib/server/jpeg";
import { photoAddress } from "@/lib/server/rows";
import { currentUser } from "@/lib/server/sessions";

/** The photo of the person who asks. Nobody else can read it. */
export const GET = route(async () => {
  const image = await transaction(async (db) => {
    const userId = await currentUser(db);
    const { rows } = await db.query<{ image: Buffer }>("select image from photos where user_id = $1", [
      userId,
    ]);
    if (!rows[0]) throw new Refusal("missing", 404);
    return rows[0].image;
  });
  return new Response(new Uint8Array(image), {
    headers: {
      "content-type": "image/jpeg",
      "cache-control": "private, max-age=31536000, immutable",
      vary: "cookie",
      "x-content-type-options": "nosniff",
    },
  });
});

export const PUT = route((input) => {
  const image = readJpeg(input.image);
  return transaction(async (db) => {
    const userId = await currentUser(db);
    const version = randomBytes(6).toString("hex");
    await db.query("update users set photo_version = $2 where id = $1", [userId, version]);
    await db.query(
      "insert into photos (user_id, image) values ($1, $2) on conflict (user_id) do update set image = excluded.image",
      [userId, image],
    );
    return { photo: photoAddress(version) };
  });
});

export const DELETE = route(() =>
  transaction(async (db) => {
    const userId = await currentUser(db);
    await db.query("update users set photo_version = null where id = $1", [userId]);
    await db.query("delete from photos where user_id = $1", [userId]);
    return {};
  }),
);
