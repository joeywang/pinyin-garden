import {test,expect} from '@playwright/test';

test('listen, revise a falling stroke, then transfer to li without tracing',async({page})=>{
 await page.goto('/'); await page.getByRole('button',{name:'Draw what you hear'}).click();
 const pad=page.getByRole('img',{name:'Pitch drawing area'});
 async function stroke(up:boolean){const b=(await pad.boundingBox())!;
  await page.mouse.move(b.x+b.width*.1,b.y+b.height*(up?.75:.25));await page.mouse.down();
  await page.mouse.move(b.x+b.width*.5,b.y+b.height*.55);
  await page.mouse.move(b.x+b.width*.9,b.y+b.height*(up?.25:.75));await page.mouse.up();}
 for(const [i,base] of ['ma','ma','li'].entries()){
  const response=page.waitForResponse(r=>new RegExp(`/audio/${base}[24]\\.mp3$`).test(r.url()));
  await page.getByRole('button',{name:'Listen',exact:true}).click(); const clip=await response; expect(clip.ok()).toBeTruthy();
  const up=clip.url().endsWith('2.mp3'); await expect(pad).toHaveAttribute('data-ready','true');
  if(i===0){await stroke(!up);await expect(page.getByRole('status').filter({hasText:'higher or lower'})).toBeVisible();await expect(pad).toHaveAttribute('data-ready','true');}
  await stroke(up);await expect(page.getByRole('status').filter({hasText:base==='ma'?(up?'má':'mà'):(up?'lí':'lì')})).toBeVisible();
  await page.getByRole('button',{name:i===2?'Finish':'Next sound'}).click();
 }
 await expect(page.getByText('Drawing complete!')).toBeVisible();
});
