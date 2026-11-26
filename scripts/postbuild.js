import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');

try {
  // 1. Process sitemap-index.xml
  const sitemapIndexPath = path.join(distDir, 'sitemap-index.xml');
  if (fs.existsSync(sitemapIndexPath)) {
    let indexXml = fs.readFileSync(sitemapIndexPath, 'utf8');
    if (!indexXml.includes('sitemap-index.xsl')) {
      indexXml = indexXml.replace(
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap-index.xsl"?>'
      );
      fs.writeFileSync(sitemapIndexPath, indexXml);
      console.log('✓ Injected stylesheet into dist/sitemap-index.xml');
    }
  }

  // 2. Process sitemap-0.xml & create dist/sitemap.xml
  const sitemap0Path = path.join(distDir, 'sitemap-0.xml');
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  if (fs.existsSync(sitemap0Path)) {
    let sitemap0Xml = fs.readFileSync(sitemap0Path, 'utf8');
    if (!sitemap0Xml.includes('sitemap.xsl')) {
      sitemap0Xml = sitemap0Xml.replace(
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>'
      );
      fs.writeFileSync(sitemap0Path, sitemap0Xml);
      console.log('✓ Injected stylesheet into dist/sitemap-0.xml');
    }
    // Also write to dist/sitemap.xml so /sitemap.xml serves directly
    fs.writeFileSync(sitemapPath, sitemap0Xml);
    const urlCount = (sitemap0Xml.match(/<loc>/g) || []).length;
    console.log(`✓ Created dist/sitemap.xml with ${urlCount} URLs and sitemap.xsl`);
  }
} catch (err) {
  console.error('Error in postbuild:', err);
}
