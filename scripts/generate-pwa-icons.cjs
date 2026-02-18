const fs = require("fs");
const path = require("path");
const { chromium } = require("@playwright/test");

const projectRoot = path.resolve(__dirname, "..");
const assetsDir = path.join(projectRoot, "assets");
const logoSvgPath = path.join(assetsDir, "numera-logo-mark.svg");

function ensureFileExists(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required file: ${filePath}`);
  }
}

function iconMarkup(svg, scale = 0.72) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
      }
      body {
        display: grid;
        place-items: center;
        background:
          radial-gradient(80% 80% at 20% 20%, #1a2e86 0%, #0a1343 65%, #080f31 100%),
          linear-gradient(165deg, #0b1549, #090f31);
      }
      .frame {
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
      }
      .logo-wrap {
        width: ${Math.round(scale * 100)}%;
        aspect-ratio: 1 / 1;
        display: grid;
        place-items: center;
        border-radius: 26%;
        background: radial-gradient(circle at 32% 28%, rgba(43, 242, 255, 0.16), rgba(12, 18, 50, 0.02) 62%);
      }
      .logo-wrap svg {
        width: 100%;
        height: 100%;
        display: block;
      }
    </style>
  </head>
  <body>
    <div class="frame">
      <div class="logo-wrap">${svg}</div>
    </div>
  </body>
</html>`;
}

async function renderIcon(page, svg, size, outputName, scale) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(iconMarkup(svg, scale), { waitUntil: "load" });
  await page.screenshot({
    path: path.join(assetsDir, outputName),
    type: "png"
  });
}

async function main() {
  ensureFileExists(logoSvgPath);
  const logoSvg = fs.readFileSync(logoSvgPath, "utf8");

  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    await renderIcon(page, logoSvg, 1024, "icon-1024.png", 0.7);
    await renderIcon(page, logoSvg, 512, "icon-512.png", 0.7);
    await renderIcon(page, logoSvg, 512, "icon-512-maskable.png", 0.58);
    await renderIcon(page, logoSvg, 192, "icon-192.png", 0.7);
    await renderIcon(page, logoSvg, 180, "apple-touch-icon-180.png", 0.7);
    await renderIcon(page, logoSvg, 167, "apple-touch-icon-167.png", 0.7);
    await renderIcon(page, logoSvg, 152, "apple-touch-icon-152.png", 0.7);
    await renderIcon(page, logoSvg, 32, "favicon-32.png", 0.7);
  } finally {
    await browser.close();
  }

  process.stdout.write("Generated iOS/PWA icons in assets/.\n");
}

main().catch((error) => {
  process.stderr.write(`${error.stack || error.message}\n`);
  process.exit(1);
});
