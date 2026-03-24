const fetchImage = async () => {
  try {
    const res = await fetch('https://files.fm/u/8zqxp86ech', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' }
    });
    const text = await res.text();
    
    // Extract potential image URLs
    const urls = text.match(/https:\/\/[\w.-]+\.files\.fm\/[\w./?-]+/g) || [];
    const downUrls = text.match(/\/down\/[\w.-]+/g) || [];
    const fUrls = text.match(/\/f\/[\w.-]+/g) || [];
    
    console.log("Found URLs:", urls.slice(0, 5));
    console.log("Found Down URLs:", downUrls.slice(0, 5));
    console.log("Found F URLs:", fUrls.slice(0, 5));
    
    import('fs').then(fs => fs.writeFileSync('page.html', text));
  } catch (e) {
    console.error(e);
  }
};
fetchImage();
