import {test,expect} from '@playwright/test';
import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
for(const offline of [true,false]) test(`catch three familiar characters offline=${offline}`,async({page,context})=>{
 await context.setOffline(offline);await page.setViewportSize({width:320,height:780});const requests:string[]=[];page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 await page.addInitScript(()=>{const Original=Audio;window.Audio=class extends Original{constructor(url?:string){super(url);Object.assign(window,{lastClip:this})}}});
 await page.goto(offline?pathToFileURL(resolve('deliverables/Pinyin-Garden.html')).href:'/');const tap=(name:string)=>page.getByRole('button',{name,exact:true}).click({timeout:3000});await tap('Go fishing');
 for(const [wrong,right,word] of [['牛','奶','牛奶'],['饭','米','米饭'],['红','茶','红茶']]){await tap(wrong);await expect(page.getByRole('status')).toContainText('another');await tap(right);await expect(page.getByRole('heading',{name:new RegExp(word)})).toBeVisible();await expect.poll(()=>page.evaluate(()=>{const a=(window as Window & {lastClip?:HTMLAudioElement}).lastClip;return Boolean(a&&a.currentTime>0&&a.duration>0&&!a.error)})).toBe(true);await tap('Hear the whole word');await tap('Release the fish')}
 await expect(page.getByRole('heading',{name:'Three fish, back in the pond!'})).toBeVisible();await tap('Fish again');await expect(page.getByRole('button',{name:'牛',exact:true})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if(offline)expect(requests).toEqual([]);
});
