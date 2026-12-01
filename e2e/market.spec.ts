import {test,expect} from '@playwright/test';
import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
for(const offline of [true,false])test(`market practice and independent review offline=${offline}`,async({page,context})=>{
 await context.setOffline(offline);await page.setViewportSize({width:320,height:780});const remote:string[]=[];page.on('request',r=>{if(/^https?:/.test(r.url()))remote.push(r.url())});await page.goto(offline?pathToFileURL(resolve('deliverables/Pinyin-Garden.html')).href:'/');const button=(name:string)=>page.getByRole('button',{name,exact:true});await button('Visit Garden Market').click({timeout:3000});await button('Help Panda shop').click();
 for(const [a,b,z] of [['m','ǐ','米'],['n','ǎi','奶'],['ch','á','茶']]){await expect(button(a)).toBeDisabled();await button('Listen to the word').click();await button(a).click();await button(b).click();await button(z).click();await button('Continue').click()}
 await button('Start list check').click();for(let i=0;i<3;i++){const prompt=await page.getByTestId('request').innerText();const z=prompt.includes('rice')?'米':prompt.includes('milk')?'奶':'茶';if(i===0)await button('Show a hint').click();if(i===1)await button(z==='米'?'茶':'米').click();await button(z).click()}
 await expect(page.getByRole('status')).toContainText('1 of 3');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await button('Back to the garden').click();await expect(page.getByText('0 / 12 flowers',{exact:false})).toBeVisible();if(offline)expect(remote).toEqual([]);
});
