import fs from 'fs';
import path from 'path';
import https from 'https';

const url = 'https://tokatayisigiokullari.com.tr/';
const outputDir = path.join(process.cwd(), 'public', 'images');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function downloadImages() {
  try {
    const response = await fetch(url);
    const html = await response.text();
    
    // Simple regex to find img src attributes
    const imgRegex = /<img[^>]+src="([^">]+)"/g;
    let match;
    const imageUrls = new Set();
    
    while ((match = imgRegex.exec(html)) !== null) {
      let imgUrl = match[1];
      if (imgUrl.startsWith('data:')) continue; // Skip base64
      if (imgUrl.startsWith('/')) {
        imgUrl = new URL(imgUrl, url).toString();
      }
      imageUrls.add(imgUrl);
    }

    console.log(`Found ${imageUrls.size} unique images.`);
    
    let count = 0;
    const downloadedFiles = [];

    for (const imgUrl of imageUrls) {
      const fileName = path.basename(new URL(imgUrl).pathname);
      const filePath = path.join(outputDir, fileName);
      
      // Skip if already exists
      if (fs.existsSync(filePath)) {
        downloadedFiles.push(fileName);
        continue;
      }
      
      console.log(`Downloading: ${imgUrl}`);
      try {
        const imgResponse = await fetch(imgUrl);
        if (imgResponse.ok) {
          const buffer = await imgResponse.arrayBuffer();
          fs.writeFileSync(filePath, Buffer.from(buffer));
          downloadedFiles.push(fileName);
          count++;
        } else {
           console.log(`Failed to download ${imgUrl}: ${imgResponse.status}`);
        }
      } catch (err) {
        console.error(`Error downloading ${imgUrl}:`, err.message);
      }
    }
    console.log(`Successfully downloaded ${count} new images. Total ready: ${downloadedFiles.length}`);
    console.log('Downloaded files:', downloadedFiles);
  } catch (error) {
    console.error('Error fetching website:', error);
  }
}

downloadImages();
