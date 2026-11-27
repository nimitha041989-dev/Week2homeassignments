import { chromium, test,webkit } from "playwright/test";

test('launch Redbus and Flipkart in two browsers',async() => {
    
 let browser =await chromium.launch({channel: 'msedge',headless:false})
 let context= await browser.newContext()
 let page= await context.newPage()
 await page.goto('https://www.redbus.in/')
 console.log('Redbus page loaded'+await page.title())
 console.log('Redbus page loaded'+page.url())
 let browser1 =await webkit.launch({headless:false})
 let context1= await browser1.newContext()
 let page1= await context1.newPage()
 await page1.goto('https://www.flipkart.com')
 console.log('Flipkart page loaded'+await page1.title())
 console.log('Flipkart page loaded'+page1.url())
 })