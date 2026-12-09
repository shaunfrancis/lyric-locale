// import { request } from "undici";

// export * from "undici";

export { errors } from "undici";
export type RequestOptions = NonNullable<Parameters<typeof request>[1]>;
export type MethodlessRequestOptions = Omit<RequestOptions, "method">;

export async function request(url : string, _ : any){

    const vanillaPuppeteer = require('puppeteer');
    const { addExtra } = require('puppeteer-extra');
    const puppeteer = addExtra(vanillaPuppeteer);
    const StealthPlugin = require('puppeteer-extra-plugin-stealth');
    puppeteer.use(StealthPlugin());

    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(url);

    // load in entire page
    await page.evaluate(() => {
        return new Promise<void>( resolve => {
            let prevScrollY = 0;
            const interval = setInterval( () => {
                prevScrollY = window.scrollY;
                window.scrollTo(0, window.scrollY + 20);
                if(prevScrollY === window.scrollY){
                    resolve();
                    clearInterval(interval);
                }
            }, 10);
        });
    });

    const element = await page.$('body');
    const text = await element.evaluate((el: { textContent: any; }) => el.textContent);
    const html = await element.evaluate((el: { innerHTML: any; }) => el.innerHTML);

    browser.close();

    return {
        body: {
            text: async () => {
                return text;
            },
            html: async () => {
                return html;
            }
        }
    }

}