const fs = require('fs');
const path = require('path');

// Resolve developer-portfolio-main directory
const projectRoot = path.resolve(__dirname, '..');

// Check fold in project root first, then in workspace root
let foldDir = path.join(projectRoot, 'fold');
if (!fs.existsSync(foldDir)) {
  const workspaceRoot = path.resolve(projectRoot, '..');
  const alternateFoldDir = path.join(workspaceRoot, 'fold');
  if (fs.existsSync(alternateFoldDir)) {
    foldDir = alternateFoldDir;
  }
}

const publicDir = path.join(projectRoot, 'public');

console.log(`Syncing assets from fold directory at: ${foldDir}`);

if (!fs.existsSync(foldDir)) {
  console.error(`Error: fold directory not found.`);
  process.exit(1);
}

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

try {
  const files = fs.readdirSync(foldDir);

  // Find PDF file (case insensitive extension)
  const pdfFile = files.find(file => file.toLowerCase().endsWith('.pdf'));
  if (pdfFile) {
    const src = path.join(foldDir, pdfFile);
    const dest = path.join(publicDir, 'Ajay-Resume.pdf');
    fs.copyFileSync(src, dest);
    console.log(`Successfully synced resume: ${pdfFile} -> public/Ajay-Resume.pdf`);
  } else {
    console.log('No PDF resume found in fold directory.');
  }

  // Find Image file (jpg, jpeg, png, webp, gif)
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
  const imgFile = files.find(file => {
    const ext = path.extname(file).toLowerCase();
    return imageExtensions.includes(ext);
  });

  if (imgFile) {
    const src = path.join(foldDir, imgFile);
    const dest = path.join(publicDir, 'profile.jpg');
    fs.copyFileSync(src, dest);
    console.log(`Successfully synced profile picture: ${imgFile} -> public/profile.jpg`);
  } else {
    console.log('No profile image found in fold directory.');
  }

} catch (err) {
  console.error('Failed to sync assets:', err);
  process.exit(1);
}
