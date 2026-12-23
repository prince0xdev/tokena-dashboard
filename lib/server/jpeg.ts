import "server-only";
import { refuseIf } from "@/lib/account/check";
import { PHOTO_SIDE } from "@/lib/account/photo-size";

const MAX_BYTES = 100_000;

/** Reads a photo sent as base64. The browser makes a small square JPEG: anything else is refused. */
export function readJpeg(sent: unknown) {
  refuseIf(typeof sent !== "string" || sent.length > MAX_BYTES * 1.4, "photo");
  const image = Buffer.from(sent as string, "base64");
  const isJpeg =
    image.length > 100 && image.readUInt16BE(0) === 0xffd8 && image.readUInt16BE(image.length - 2) === 0xffd9;
  refuseIf(!isJpeg || image.length > MAX_BYTES, "photo");
  const size = sizeOf(image);
  refuseIf(size?.width !== PHOTO_SIDE || size.height !== PHOTO_SIDE, "photo");
  return image;
}

/** Goes from one part of the file to the next until the one that holds the size. */
function sizeOf(image: Buffer) {
  for (let at = 2; at + 9 < image.length && image[at] === 0xff; at += 2 + image.readUInt16BE(at + 2)) {
    const isFrame = image[at + 1] >= 0xc0 && image[at + 1] <= 0xc2;
    if (isFrame) return { height: image.readUInt16BE(at + 5), width: image.readUInt16BE(at + 7) };
  }
  return null;
}
