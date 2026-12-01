import { test,expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
for (const offline of [false,true]) test(`Firefly delivery (${offline?'offline':'web'})`,async({page,context})=>{
 const requests:string[]=[]; page.on('request',r=>{if(/^https?:/.test(r.url())) requests.push(r.url())});
 await context.setOffline(offline); await page.setViewportSize({width:320,height:780});
 await page.goto(offline?pathToFileURL(resolve('deliverables/Pinyin-Garden.html')).href:'/');
 const btn=(name:string)=>page.getByRole('button',{name,exact:true});
 await btn('Enter The Firefly Post').click({timeout:3000});
 await expect(btn('lí')).toBeDisabled(); await btn('Lantern hint').click();
 for(const [right,wrong] of [['lí','lì'],['mà','má'],['lì','lí']]){
  await btn('Listen to the whisper').click();await btn(wrong).click();await expect(page.getByRole('status').filter({hasText:'Listen again'})).toBeVisible();await btn(right).click();
 }
 await btn('Deliver at the moon gate').click();await expect(page.getByText(/Crow is still waiting for cake/)).toBeVisible();await btn('Play again').click();await expect(btn('lí')).toBeDisabled();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await btn('Back to garden').click();await expect(btn('Go fishing')).toBeVisible();if(offline)expect(requests).toEqual([]);
});