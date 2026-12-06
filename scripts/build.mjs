import { mkdir, writeFile, cp } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { site, siteUrl, areaLabel, validatePublication } from '../src/site-config.mjs';
import { services, regions } from '../src/content.mjs';
import { layout, homePage, regionPage, servicePage, aboutPage, contactPage, privacyPage } from '../src/templates.mjs';

validatePublication(site);
const dist = resolve(process.env.BUILD_DIR || 'dist');
const withBasePath = html => site.basePath ? html.replace(/\b(href|src|action)="\/(?!\/)/g, (_, attribute) => `${attribute}="${site.basePath}/`) : html;
await mkdir(dist,{recursive:true});
await cp(resolve('assets'),join(dist,'assets'),{recursive:true});
const pages = [
  {path:'/',title:`İzmir Uzman Elektrik | ${site.areas.join(', ')}`,description:`${areaLabel}’de elektrik arıza, tesisat, pano ve aydınlatma işleri. İzmir Uzman Elektrik servis bilgilerini inceleyin.`,body:homePage()},
  ...regions.map(r=>({path:`/${r.slug}/`,title:`${r.name} Elektrikçi | İzmir Uzman Elektrik`,description:r.intro,body:regionPage(r),region:r.name})),
  ...services.map(s=>({path:`/hizmetler/${s.slug}/`,title:`${s.title} | İzmir Uzman Elektrik`,description:s.description,body:servicePage(s),service:s.name})),
  {path:'/hakkimizda/',title:'Hakkımızda | İzmir Uzman Elektrik',description:`İzmir Uzman Elektrik ve ${areaLabel} odaklı hizmet yaklaşımımız hakkında bilgi alın.`,body:aboutPage()},
  {path:'/iletisim/',title:'İletişim ve Servis | İzmir Uzman Elektrik',description:`${areaLabel} elektrik hizmetleri için İzmir Uzman Elektrik iletişim ve servis bilgileri.`,body:contactPage()},
  {path:'/gizlilik/',title:'Gizlilik | İzmir Uzman Elektrik',description:'İzmir Uzman Elektrik web sitesi gizlilik açıklaması.',body:privacyPage()}
];
for(const page of pages){
  const dir = join(dist,page.path);
  await mkdir(dir,{recursive:true});
  await writeFile(join(dir,'index.html'),withBasePath(layout(page)));
}
await writeFile(join(dist,'robots.txt'),site.preview?'User-agent: *\nDisallow: /\n':`User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
await writeFile(join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p=>p.path!='/gizlilik/').map(p=>`<url><loc>${siteUrl}${p.path}</loc></url>`).join('')}</urlset>`);
await writeFile(join(dist,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n${site.preview?'  X-Robots-Tag: noindex, nofollow\n':''}`);
await writeFile(join(dist,'404.html'),withBasePath(layout({path:'/404.html',indexable:false,title:'Sayfa bulunamadı | İzmir Uzman Elektrik',description:'Aradığınız sayfa bulunamadı.',body:'<section class="wrap inner-hero"><h1>Bu sayfa yok.</h1><div class="inner-hero-bottom"><p>Hizmetleri ana sayfadan inceleyebilir veya iletişim bilgilerine ulaşabilirsiniz.</p><a href="/" class="button">Ana sayfaya dön</a></div></section>'})));
await writeFile(join(dist,'llms.txt'),`# İzmir Uzman Elektrik\n\nİzmir'de evlere ve iş yerlerine adrese servis veren elektrikçi.\n\n- Telefon: ${site.phoneDisplay}\n- Çalışma saatleri: ${site.hours}\n- Hizmet bölgeleri: ${areaLabel}\n- Müşteri kabul edilen mağaza bulunmaz.\n\n## Sayfalar\n\n${pages.filter(page=>page.path!='/gizlilik/').map(page=>`- [${page.title}](${siteUrl}${page.path}): ${page.description}`).join('\n')}\n`);
// Domain redirects are configured with Cloudflare Bulk Redirects, not Pages _redirects.
await writeFile(join(dist,'_redirects'),'');
await writeFile(join(dist,'.nojekyll'),'');
console.log(`${pages.length} sayfa oluşturuldu. Mod: ${site.preview?'özel taslak (noindex)':'yayın'}.`);
