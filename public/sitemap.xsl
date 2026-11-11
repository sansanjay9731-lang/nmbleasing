<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="en">
      <head>
        <title>XML Sitemap | NMB Leasing Solutions (218 URLs)</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style type="text/css">
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background-color: #0b1329;
            color: #e2e8f0;
            margin: 0;
            padding: 30px 20px;
          }
          .container {
            max-width: 1100px;
            margin: 0 auto;
            background: #0f1c3f;
            border: 1px solid #1e293b;
            border-radius: 16px;
            padding: 32px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.5);
          }
          h1 {
            color: #f59e0b;
            font-size: 26px;
            font-weight: 800;
            margin: 0 0 8px 0;
          }
          p.subtitle {
            color: #94a3b8;
            font-size: 14px;
            margin: 0 0 24px 0;
            line-height: 1.6;
          }
          .stats {
            display: inline-block;
            background: rgba(245, 158, 11, 0.15);
            border: 1px solid rgba(245, 158, 11, 0.3);
            color: #fde68a;
            font-size: 13px;
            font-weight: 700;
            padding: 6px 14px;
            border-radius: 9999px;
            margin-bottom: 24px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
          }
          th {
            background-color: #030712;
            color: #f8fafc;
            text-align: left;
            padding: 12px 14px;
            border-bottom: 2px solid #334155;
            font-weight: 700;
            text-transform: uppercase;
            font-size: 11px;
            letter-spacing: 0.05em;
          }
          td {
            padding: 10px 14px;
            border-bottom: 1px solid #1e293b;
            color: #cbd5e1;
            word-break: break-all;
          }
          tr:hover td {
            background-color: #1e293b;
          }
          a {
            color: #38bdf8;
            text-decoration: none;
            transition: color 0.15s;
          }
          a:hover {
            color: #f59e0b;
            text-decoration: underline;
          }
          .footer {
            margin-top: 24px;
            padding-top: 16px;
            border-top: 1px solid #1e293b;
            font-size: 12px;
            color: #64748b;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>NMB Leasing Solutions · XML Sitemap</h1>
          <p class="subtitle">
            Authoritative commercial property sitemap covering verified office spaces, retail showrooms, warehouses, and micro-market intelligence across Visakhapatnam, Vijayawada, and Andhra Pradesh.
          </p>
          <div class="stats">
            Total URLs in Sitemap: <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/>
          </div>
          <table>
            <thead>
              <tr>
                <th width="8%">#</th>
                <th width="72%">Canonical URL</th>
                <th width="20%">Protocol</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><xsl:value-of select="position()"/></td>
                  <td>
                    <a>
                      <xsl:attribute name="href">
                        <xsl:value-of select="sitemap:loc"/>
                      </xsl:attribute>
                      <xsl:value-of select="sitemap:loc"/>
                    </a>
                  </td>
                  <td>HTTPS (Encrypted)</td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
          <div class="footer">
            Generated for Googlebot, Bingbot &amp; AI Search Engines · NMB Leasing Solutions, Dwarakanagar, Visakhapatnam.
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
