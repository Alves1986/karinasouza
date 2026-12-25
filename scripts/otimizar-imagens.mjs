// Script avulso já executado (imagens webp geradas em public/).
// O sharp NÃO é dependência do projeto: ele entrou no package.json sem atualizar o
// pnpm-lock.yaml e quebrou o deploy de produção (ERR_PNPM_OUTDATED_LOCKFILE).
// Para rodar de novo: instale antes com `pnpm add -D sharp` (atualiza o lockfile junto).
import sharp from "sharp";
import { writeFile, mkdir } from "node:fs/promises";

const HERO = "https://hotmart.s3.amazonaws.com/product_pictures/357f2ca6-6b40-4ef0-b064-99de272fa30c/PostparaInstagramsobrecursodenaildesignerrosaecinza.PNG";
const SECOND = "https://static-media.hotmart.com/TLllXLNRpicyd-9FVdTTurKzwLI=/filters:quality(1):format(webp)/klickart-prod/uploads/media/file/10532488/kaka.jpeg";

await mkdir("public", { recursive: true });

const heroBuf = await (await fetch(HERO)).arrayBuffer();
await sharp(Buffer.from(heroBuf)).resize({ width: 880 }).webp({ quality: 78 }).toFile("public/hero-karina.webp");

const secondBuf = await (await fetch(SECOND)).arrayBuffer();
await sharp(Buffer.from(secondBuf)).resize({ width: 800 }).webp({ quality: 78 }).toFile("public/karina-foto.webp");

console.log("ok");
