"use client";

import { getMember, setMember } from "@/lib/stores/account";
import { Refusal } from "./check";
import { PHOTO_SIDE } from "./photo-size";
import { request } from "./request";

/** Cuts the middle of a picture into a small square. Drawing it again also removes where it was taken. */
async function square(file: File) {
  const picture = await createImageBitmap(file).catch(() => null);
  if (!picture) throw new Refusal("photo");
  const side = Math.min(picture.width, picture.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = PHOTO_SIDE;
  const brush = canvas.getContext("2d")!;
  brush.fillStyle = "white";
  brush.fillRect(0, 0, PHOTO_SIDE, PHOTO_SIDE);
  brush.imageSmoothingQuality = "high";
  const [left, top] = [(picture.width - side) / 2, (picture.height - side) / 2];
  brush.drawImage(picture, left, top, side, side, 0, 0, PHOTO_SIDE, PHOTO_SIDE);
  picture.close();
  return canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
}

function show(photo: string | undefined) {
  const member = getMember();
  if (member) setMember({ ...member, profile: { ...member.profile, photo } });
}

export async function savePhoto(file: File) {
  const { photo } = await request<{ photo: string }>("PUT", "/api/account/photo", {
    image: await square(file),
  });
  show(photo);
}

export async function removePhoto() {
  await request("DELETE", "/api/account/photo");
  show(undefined);
}
