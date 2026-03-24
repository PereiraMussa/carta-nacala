import fs from 'fs';
const text = fs.readFileSync('page.html', 'utf8');
const urls = text.match(/https?:\/\/[^"'\s]+/g) || [];
console.log("URLs:", urls.filter(u => u.includes('files.fm') || u.includes('jpg') || u.includes('png')).slice(0, 20));
