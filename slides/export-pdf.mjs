#!/usr/bin/env node
/**
 * HTML Slide → PDF Exporter
 *
 * Screenshots each slide at 1280×720 via Puppeteer,
 * then assembles them into a landscape PDF with pdf-lib.
 *
 * Usage:
 *   node export-pdf.mjs <input.html> [output.pdf]
 *
 * Examples:
 *   node export-pdf.mjs demo.html
 *   node export-pdf.mjs demo.html output/deck.pdf
 */

import { readFileSync } from 'fs';
import { resolve, basename, dirname } from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';
import { PDFDocument } from 'pdf-lib';

const SLIDE_W = 1280;
const SLIDE_H = 720;
const SCALE = 2;  // 2x for crisp rendering (2560×1440 capture → scaled into PDF)

async function exportPdf(inputPath, outputPath) {
  const absInput = resolve(inputPath);
  const absOutput = outputPath
    ? resolve(outputPath)
    : absInput.replace(/\.html?$/i, '.pdf');

  console.log(`Input:  ${absInput}`);
  console.log(`Output: ${absOutput}`);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: SLIDE_W,
    height: SLIDE_H,
    deviceScaleFactor: SCALE,
  });

  const fileUrl = `file://${absInput}`;
  await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait for fonts to load
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 500));

  const slideCount = await page.evaluate(() =>
    document.querySelectorAll('.slide-deck .slide').length
  );
  console.log(`Slides: ${slideCount}`);

  const screenshots = [];

  for (let i = 0; i < slideCount; i++) {
    process.stdout.write(`  Capturing slide ${i + 1}/${slideCount}…`);

    // Navigate to slide and hide UI chrome
    await page.evaluate((idx) => {
      const slides = document.querySelectorAll('.slide-deck .slide');
      slides.forEach((s, j) => {
        s.classList.toggle('active', j === idx);
        s.style.opacity = j === idx ? '1' : '0';
        s.style.pointerEvents = j === idx ? 'auto' : 'none';
        // Reset transform to fill viewport exactly
        s.style.transform = j === idx ? 'translate(0,0) scale(1)' : '';
      });
      // Hide navigation UI
      document.querySelectorAll('.slide-nav, .slide-progress').forEach((el) => {
        el.style.display = 'none';
      });
    }, i);

    await new Promise((r) => setTimeout(r, 200));

    const png = await page.screenshot({
      type: 'png',
      clip: { x: 0, y: 0, width: SLIDE_W, height: SLIDE_H },
    });

    screenshots.push(png);
    process.stdout.write(' done\n');
  }

  await browser.close();

  // Assemble PDF
  console.log('Assembling PDF…');
  const pdfDoc = await PDFDocument.create();

  // 1280×720 px at 72dpi → 1280×720 pt (matches screen exactly)
  const pageWidth = SLIDE_W;
  const pageHeight = SLIDE_H;

  for (const png of screenshots) {
    const img = await pdfDoc.embedPng(png);
    const pdfPage = pdfDoc.addPage([pageWidth, pageHeight]);
    pdfPage.drawImage(img, {
      x: 0,
      y: 0,
      width: pageWidth,
      height: pageHeight,
    });
  }

  const pdfBytes = await pdfDoc.save();
  const { writeFileSync } = await import('fs');
  writeFileSync(absOutput, pdfBytes);

  const sizeMB = (pdfBytes.length / 1024 / 1024).toFixed(1);
  console.log(`Done! ${absOutput} (${sizeMB} MB, ${slideCount} pages)`);
}

// --- CLI ---
const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('Usage: node export-pdf.mjs <input.html> [output.pdf]');
  process.exit(1);
}

exportPdf(args[0], args[1]).catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
