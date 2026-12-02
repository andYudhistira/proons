import test from 'node:test';
import assert from 'node:assert/strict';
import {routePaths,routeFromPath,normalizePath,isPlainClick} from '../src/routes.js';
import {pageMetadata,metadataTags,sitemapXml,robotsTxt} from '../src/seo.js';

test('Clean routes map to distinct content; unknown URLs do not become the home page',()=>{
 assert.equal(routePaths.length,13);assert.deepEqual(routeFromPath('/products/truffle'),{page:'products',view:'detail',productId:'truffle'});
 assert.equal(routeFromPath('/products/custom-made/').view,'custom');assert.equal(routeFromPath('/no-such-page').page,'not-found');assert.equal(routeFromPath('/products/missing').page,'not-found');
 assert.equal(normalizePath('/about/?a=1'),'/about');
});
test('Every indexable page has its own title, description and canonical on the official domain',()=>{
 const metas=routePaths.map(path=>pageMetadata(path));assert.equal(new Set(metas.map(meta=>meta.title)).size,13);assert.equal(new Set(metas.map(meta=>meta.description)).size,13);
 for(let index=0;index<routePaths.length;index++){const meta=metas[index];assert.equal(meta.canonical,new URL(routePaths[index],'https://www.proons-on.com').href);assert.ok(meta.description.length>60);const tags=metadataTags(routePaths[index]);assert.equal((tags.match(/rel="canonical"/g)||[]).length,1);assert.ok(tags.includes('property="og:image"'));assert.ok(tags.includes('name="twitter:card"'));}
 assert.equal(pageMetadata('/missing').noindex,true);assert.equal(pageMetadata('/missing').canonical,null);
});
test('Sitemap and robots advertise only clean canonical routes',()=>{
 const xml=sitemapXml();assert.equal((xml.match(/<loc>/g)||[]).length,13);assert.ok(!xml.includes('#'));assert.ok(!xml.includes('/404'));assert.ok(robotsTxt().includes('https://www.proons-on.com/sitemap.xml'));
});
test('Modified and already handled clicks retain native link behavior',()=>{
 assert.equal(isPlainClick({button:0}),true);for(const event of[{button:1},{button:0,ctrlKey:true},{button:0,metaKey:true},{button:0,defaultPrevented:true}])assert.equal(isPlainClick(event),false);
});
