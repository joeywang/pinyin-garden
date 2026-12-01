import {test,expect} from '@playwright/test';
test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:780}});
test('cancel, swipe, and tap after listening',async({page,context})=>{
 await page.goto('/');const button=(name:string)=>page.getByRole('button',{name,exact:true});
 await button('Draw what you hear').tap();const pad=page.getByRole('img',{name:'Pitch drawing area'});
 await expect(button('Higher')).toBeVisible();await expect(button('Higher')).toBeDisabled();await expect(pad).toHaveCSS('touch-action','auto');
 await button('Listen').tap();await expect(pad).toHaveCSS('touch-action','none');await pad.scrollIntoViewIfNeeded();
 const b=(await pad.boundingBox())!, session=await context.newCDPSession(page);
 for(const cancelled of [true,false]){
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width*.2,y:b.y+b.height*.75}]});
  await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:b.x+b.width*.8,y:b.y+b.height*.25}]});
  await session.send('Input.dispatchTouchEvent',{type:cancelled?'touchCancel':'touchEnd',touchPoints:[]});
  if(cancelled) await expect(button('Next sound')).toHaveCount(0);
 }
 await expect(pad).toHaveCSS('touch-action','auto');await session.detach();await button('Next sound').press('Enter');await expect(button('Lower')).toBeDisabled();
 await button('Listen').tap();await button('Lower').tap();await expect(page.getByText('Yes! mà finishes lower than it starts.')).toBeVisible();
});