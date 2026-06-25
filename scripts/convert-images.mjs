import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ASSETS_DIR =
  "C:\\Users\\dlipk\\.cursor\\projects\\c-Users-dlipk-OneDrive-Desktop-Cursor-memos-barbershop\\assets";
const OUT_DIR = path.join(process.cwd(), "public", "images");
const PREFIX =
  "c__Users_dlipk_AppData_Roaming_Cursor_User_workspaceStorage_4c3501493be83ec2a10e57fed6ecab2c_images_image-";

const IMAGES = [
  {
    id: "65858671-1b30-4295-a295-c239840df8d1",
    out: "hero.webp",
    width: 1920,
    quality: 82,
  },
  {
    id: "4402fbd7-62e0-46dd-b0dc-264d8019762b",
    out: "about.webp",
    width: 1200,
    quality: 82,
  },
  {
    id: "65858671-1b30-4295-a295-c239840df8d1",
    out: "gallery/innenraum.webp",
    width: 1400,
    quality: 80,
  },
  {
    id: "ddc795e7-78bb-4e9a-ac73-0c784fe59449",
    out: "gallery/aussen.webp",
    width: 1400,
    quality: 80,
  },
  {
    id: "f6be49b7-e3aa-4b1b-8688-35dc334d0090",
    out: "gallery/haarschnitt.webp",
    width: 1200,
    quality: 80,
  },
  {
    id: "d3a030ec-f16c-471e-8416-f4f146032510",
    out: "gallery/fade-cut.webp",
    width: 1200,
    quality: 80,
  },
  {
    id: "7ce4f6bd-89ff-4fc7-a07f-c4fb32b42528",
    out: "gallery/barber-service.webp",
    width: 1200,
    quality: 80,
  },
  {
    id: "436cbbf6-1ea5-4c64-b998-18ae1d8744c7",
    out: "gallery/styling.webp",
    width: 1200,
    quality: 80,
  },
  {
    id: "df56a2b5-7cb9-4a7e-a24e-0e3aaec75717",
    out: "gallery/konturen.webp",
    width: 1200,
    quality: 80,
  },
];

async function convert() {
  await mkdir(path.join(OUT_DIR, "gallery"), { recursive: true });

  for (const image of IMAGES) {
    const input = path.join(ASSETS_DIR, `${PREFIX}${image.id}.png`);
    const output = path.join(OUT_DIR, image.out);

    await sharp(input)
      .rotate()
      .resize({ width: image.width, withoutEnlargement: true })
      .webp({ quality: image.quality })
      .toFile(output);

    console.log(`✓ ${image.out}`);
  }
}

convert().catch((error) => {
  console.error(error);
  process.exit(1);
});
