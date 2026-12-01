import {test,expect} from '@playwright/test';
test.use({hasTouch:true});
for(const width of [320,390]) test(`phone navigation and launch targets at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:740}); await page.goto('/');
 const nav=page.getByRole('navigation',{name:'Main navigation'}).getByRole('button');
 const boxes=await nav.evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().toJSON()));
 expect(boxes[0].y).toBe(boxes[1].y);expect(boxes[2].y).toBeGreaterThan(boxes[0].y);expect(boxes[2].y).toBe(boxes[3].y);
 for(const button of await page.locator('.play-banner button').all()){
  const b=(await button.boundingBox())!;expect(b.height).toBeGreaterThanOrEqual(44);expect(b.width).toBeGreaterThan(width*.65);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await nav.nth(1).tap();await expect(nav.nth(1)).toHaveAttribute('aria-current','page');
});
