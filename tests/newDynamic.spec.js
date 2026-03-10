import { expect,test} from "@playwright/test"

test("newDymaic",async({browser})=>{

    
    const context = await browser.newContext();
    const page = await context.newPage();  


    await page.goto("https://www.amazon.in/")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("iphone 17")
    await page.locator("//input[@type='submit']").click();

     

    const[newpage] = await Promise.all([
             context.waitForEvent("page"),
             page.click("//h2[contains(text(),'Results')]  //ancestor::div[@data-cel-widget='search_result_1']  //following-sibling::div[@role='listitem']  //descendant::h2[contains(@aria-label,'Sponsored Ad - iPhone 17 Pro')   and contains(@aria-label,'Cosmic Orange')]")
    ])//h2[text()='Results']//ancestor::div[@data-cel-widget="search_result_1"]//following-sibling::div[@role="listitem"]//descendant::div[contains(@aria-label="Sponsored Ad - iPhone 16e 128 GB")]
                 await newpage.waitForLoadState();
  

                   const title = await newpage.title();
    console.log(title);

})