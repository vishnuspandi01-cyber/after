
 test("newFullRight",async({page})=>{
    await page.goto("https://adactinhotelapp.com/index.php");
    const buslogin = await page.locator("//input[@id='username']");
    await buslogin.fill("vishnupandi");
    const busloginpass = await page.locator("//input[@id='password']");
    await busloginpass.fill("vishnu2000");
    const busloginbutton = await page.locator("//input[@id='login']");
    await busloginbutton.click();
    //await page.screenshot({path:"screen/buslogin.png"});
    const buslocation = await page.locator("//select[@id='location']");
    await buslocation.selectOption({value:"London"});
    const busconfrimedlocat= await buslocation.locator("option:checked").textContent();
    console.log("the bus is"+busconfrimedlocat);
    
    const bushotel = await page.locator("//select[@id='hotels']");
    await bushotel.selectOption({value:"Hotel Sunshine"});
    const busconfhotel = await bushotel.locator("option:checked").textContent();
    console .log("The Hotel is "+busconfhotel);

    const hotelstand = await page.locator("//select[@id='room_type']");
    await hotelstand.selectOption({value:"Double"});
    const hotelconfrimed = await hotelstand.locator("option:checked").textContent();
    console.log("The Hotel Room is "+hotelconfrimed);
    

    const hotelroom = await page.locator("//select[@id='room_nos']");
    await hotelroom.selectOption({index:2});
    const hotelconfrmedroom= await hotelroom.locator("option:checked").textContent();
    console.log("The confrimed room for "+hotelconfrmedroom +"person");
    
    const hoteldate = await page.locator("//input[@id='datepick_in']");
    await hoteldate.fill("10/01/2026");
    
    const hoteldateout = await page.locator("//input[@id='datepick_out']");
    await hoteldateout.fill("13/01/2026");

    const adultroommate = await page.locator("//select[@id='adult_room']");
    await adultroommate.selectOption({index:2});
    const adult = await adultroommate.locator("option:checked").textContent();
    console.log("The adult is"+ adult+"person");

    const childroomate = await page.locator("//select[@id='child_room']");
    await childroomate.selectOption({index:2});
    const child = await childroomate.locator("option:checked").textContent();
    console.log("The adult is"+ child+"person");

    const search = await page.locator("//input[@id='Submit']");
    await search.click();

    const booking = await page.locator("//input[@id='radiobutton_0']");
    await booking.click();

    const bookingcont = await page.locator("//input[@id='continue']");
    await bookingcont.click();


    const firstname = await page.locator("//input[@id='first_name']");
    await firstname.fill("vishnu");

    const lastname = await page.locator("//input[@id='last_name']");
    await lastname.fill("pandi");


    const address = await page.locator("//textarea[@id='address']");
    await address.fill("M-261 Vaigai Street Ellis Nagar Maduari-625010")

     const card = await page.locator("//input[@id='cc_num']");
     await card.fill("1234567890111111");

    

     const cardtype = await page.locator("//select[@id='cc_type']");
     await cardtype.selectOption({label:"VISA"});
     const confrimedcardtype = await cardtype.locator("option:checked").textContent();
     console.log("The card is"+ confrimedcardtype);
     
       const excard = await page.locator("//select[@id='cc_exp_month']");
      await  excard.selectOption({label:"April"});
       const confrimedcard = await excard.locator("option:checked").textContent();
       console.log("The expiry date is"+ confrimedcard);
       

       const year = await page.locator("//select[@id='cc_exp_year']");
         await  year.selectOption({index:8})
       const confrimedexpyear = await year.locator("option:checked").textContent();
       console.log("The expiry year is"+ confrimedexpyear);
       
       const cvv = await page.locator("//input[@id='cc_cvv']");
        await cvv.fill("234");

        const booknow = await page.locator("//input[@id='book_now']");
         await booknow.click();
         await page.waitForTimeout(20000);
         await page.screenshot({path:"screen/bookconfrimed.png"});
 })



 import { test, expect } from "@playwright/test";

test("window", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.amazon.in/");

    const searchbox = await page.locator("//input[@id='twotabsearchtextbox']");
    await searchbox.fill("iphone17");

    const searchbox1 = await page.locator("//input[@id='nav-search-submit-button']");
    await searchbox1.click();

    const [newpage] = await Promise.all([
        context.waitForEvent("page"),
        page.click("(//h2[contains(@aria-label,'iPhone')])[1]")
    ]);

    expect(newpage).not.toBe(page);

    await newpage.waitForLoadState();

    const title = await newpage.title();
    console.log(title);

    const addtocart = await newpage.locator("//input[@id='buy-now-button']");
    await addtocart.click();

    const entertheusername = await newpage.locator("//input[@name='email']");
    await entertheusername.fill("vishnu.malar2407@gmail.com");

    const continues = await newpage.locator("//span[@id='continue']");
    await continues.click();

    const account = await newpage.locator("//input[@class='a-button-input']");
    await account.click();

    const phone = await newpage.locator("//input[@id='ap_phone_number']");
    await phone.fill("7904955746");

    const customername = await newpage.locator("//input[@name='customerName']");
    await customername.fill("vishnukumar");

    const passwords = await newpage.locator("//input[@name='password']");
    await passwords.fill("RDX123890");

    const verify = await newpage.locator("//input[@id='continue']");
    await verify.click();

    

    await page.waitForTimeout(5000);
});
