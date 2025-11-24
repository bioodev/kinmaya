#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Source and destination directories
const sourceDir = path.join(__dirname, '../../inspirational-repositories/mayan-calendar-main/components/icons');
const destDir = path.join(__dirname, 'src/components/icons/nahuales-svg');

// List of nahuales to convert (based on available JS files in source)
const nahualesToConvert = [
  'Aqabal', 'Kan', 'Kame', 'E', 'Batz', 'Aj', 'Tzikin', 'Ajmak', 'Noj', 'Tijax', 'Kawoq', 'Ajpu'
];

// Already converted nahuales (skip these)
const alreadyConverted = ['Imox', 'Iq', 'Ix', 'Toj', 'Tzi'];

// TypeScript template function
function createTSXTemplate(componentName, svgContent) {
  return `import React from 'react';

interface SVGProps {
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

const ${componentName}: React.FC<SVGProps> = (props) => (
${svgContent}
);

export default ${componentName};`;
}

// Function to convert JS SVG component to TSX
function convertJSToTSX(jsFilePath, componentName) {
  try {
    const jsContent = fs.readFileSync(jsFilePath, 'utf8');

    // Extract SVG content using regex
    const svgMatch = jsContent.match(/const\s+\w+\s*=\s*\([^)]*\)\s*=>\s*\(([\s\S]*?)\);/);

    if (!svgMatch) {
      console.error(`❌ Could not extract SVG content from ${componentName}.js`);
      return false;
    }

    let svgContent = svgMatch[1].trim();

    // Clean up the SVG content
    svgContent = svgContent
      // Remove React import references
      .replace(/import \* as React from ["']react["'];?\s*/g, '')
      // Fix prop spreading
      .replace(/\{\.\.\.props\}/g, '{...props}')
      // Add proper indentation (2 spaces)
      .split('\n')
      .map(line => '  ' + line)
      .join('\n');

    return createTSXTemplate(componentName, svgContent);
  } catch (error) {
    console.error(`❌ Error processing ${componentName}:`, error.message);
    return false;
  }
}

// Main conversion function
function convertNahuales() {
  console.log('🚀 Starting automatic nahual conversion...\n');

  let converted = 0;
  let skipped = 0;
  let errors = 0;

  for (const nahual of nahualesToConvert) {
    const sourceFile = path.join(sourceDir, `${nahual}.js`);
    const destFile = path.join(destDir, `${nahual}.tsx`);

    // Skip if already converted
    if (alreadyConverted.includes(nahual)) {
      console.log(`⏭️  Skipping ${nahual} (already converted)`);
      skipped++;
      continue;
    }

    // Skip if destination already exists and is authentic SVG
    if (fs.existsSync(destFile)) {
      const existing = fs.readFileSync(destFile, 'utf8');
      if (!existing.includes('createSimpleNahual') && !existing.includes('createEmojiNahual')) {
        console.log(`⏭️  Skipping ${nahual} (already has authentic SVG)`);
        skipped++;
        continue;
      }
    }

    // Check if source exists
    if (!fs.existsSync(sourceFile)) {
      console.error(`❌ Source file not found: ${sourceFile}`);
      errors++;
      continue;
    }

    // Convert JS to TSX
    const tsxContent = convertJSToTSX(sourceFile, nahual);

    if (tsxContent) {
      // Write the TSX file
      fs.writeFileSync(destFile, tsxContent);
      console.log(`✅ Converted ${nahual}.js → ${nahual}.tsx`);
      converted++;
    } else {
      errors++;
    }
  }

  console.log(`\n📊 Conversion Summary:`);
  console.log(`   ✅ Converted: ${converted}`);
  console.log(`   ⏭️  Skipped: ${skipped}`);
  console.log(`   ❌ Errors: ${errors}`);
  console.log(`   📁 Total processed: ${nahualesToConvert.length}`);

  if (converted > 0) {
    console.log(`\n🎉 Successfully converted ${converted} nahuales to authentic SVG!`);
    console.log(`\n📝 Next steps:`);
    console.log(`   1. Update imports in index.tsx`);
    console.log(`   2. Remove old placeholder components`);
    console.log(`   3. Test the application`);
  }
}

// Create destination directory if it doesn't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Run the conversion
convertNahuales();