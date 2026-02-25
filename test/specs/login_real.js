let wd = require("selenium-webdriver"),
    By = wd.By;
let driver;
const fs = require('fs');
const path = require('path');

before(async function() {
  this.timeout(80000);
    let appiumCaps = { 
        platformName: "Android",
        deviceName: "RZ8M505Q0NR ",
        app: "C:\\Users\\hp\\appium_js\\ E-care-5 Sept.apk",
        browserName: ''
    };
    driver = await new wd.Builder().usingServer("http://127.0.0.1:4723/wd/hub")
        .withCapabilities(appiumCaps).build();

    await driver.manage().setTimeouts( { implicit: 5000 } );
   	})


const assert = require('assert');

beforeEach(async function() {
   if (driver && typeof driver.startRecordingScreen === 'function') {
       await driver.startRecordingScreen();
   }
//   await driver.executeScript("mobile: startScreenRecording", {
//     videoType: "mp4",
//   })
   
});

afterEach(async function() {
    // Screenshot on failure
    if (this.currentTest.state === 'failed' && typeof driver !== 'undefined') {
        try {
            const image = await driver.takeScreenshot();
            const screenshotDir = path.join(__dirname, '..', 'screenshots');
            fs.mkdirSync(screenshotDir, { recursive: true });
            const filename = `${this.currentTest.title.replace(/[^a-z0-9]/gi, '_')}.png`;
            const filepath = path.join(screenshotDir, filename);
            fs.writeFileSync(filepath, image, 'base64');
            console.log(`Screenshot saved: ${filepath}`);
        } catch (err) {
            console.log('⚠️ Could not take screenshot:', err);
        }
    }
});

describe('Login ', function() {
    it.only('TC_001 Verify that When user login into application with enter valid username and valid password then user is login successfully', async function() { 
        this.timeout(30000);
    await driver.sleep(10000);   
    
          let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
		await NextButton.click();
        let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code"));
		await EnterSCtext.sendKeys("DEMOIN");

        let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
		await ContinueButton1.click();

        let Enterusernametext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textUserName"));
		await Enterusernametext.sendKeys("sf001");

        let ContinueButton2 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
		await ContinueButton2.click();

        let Enterpasstext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textPassword"));
		await Enterpasstext.sendKeys("Francis1988");

        let ContinueButton3 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
		await ContinueButton3.click();
        
       // let profileButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/img_user_avatar"));
		//await profileButton.click();

        //  let logoutbutton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/recyclerView"]/android.view.ViewGroup[11])
		// // await logoutbutton.click()id="com.franciscan.ecare_pro:id/recyclerView"]/android.view.ViewGroup[11]

        // let logoutbutton = await scrollToText('Logout');
        //  await logoutbutton.click();

        //  let okButton = await driver.findElement(By.id("android:id/button1]"));
		//  await okButton.click();

    })
    it.skip('TC_002 Verify that When user login into application with invalid school code  then user get an error message', async function() { 
    this.timeout(30000);
    await driver.sleep(10000);   
            let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();

        // Assert that the user is navigated to the Enter School Code screen
        let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code"));
        await EnterSCtext.sendKeys("ABCDEF");

        let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton1.click();

        let ErrorMessage = await driver.findElement(By.id("com.franciscan.ecare_pro:id/snackbar_text"));
        assert.strictEqual(await ErrorMessage.getText(),"Please enter a valid school code.");
    })
    it.skip('TC_003 Verify that When user  login into application with type space in Enter School Code field then user get an error message',async function() {
    this.timeout(30000);
    await driver.sleep(10000);  
     let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();

        // Assert that the user is navigated to the Enter School Code screen
        let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code"));
        await EnterSCtext.sendKeys("      ");

        let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton1.click();

        let ErrorMessage = await driver.findElement(By.id("com.franciscan.ecare_pro:id/snackbar_text"));
        assert.strictEqual(await ErrorMessage.getText(),"Please enter a valid school code.");
})
    it.skip('TC_004 Verify that When user click on Find Your School Code then user navigates to Search Your School page', async function() {
        this.timeout(30000);
        await driver.sleep(10000);
       let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
		await NextButton.click();
        let FindYourSchoolCode = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_find_school_college")).click();
        // Assert that the user is navigated to the Search Your School page
       let heading = await driver.findElement(By.xpath("//android.widget.TextView[@text='Search Your School']"))
       const actualText = await heading.getText();
       assert.strictEqual(actualText, 'Search Your School');
       //assert.strictEqual(await SearchYourSchool.getText(), "Search Your School");
      //let isVisible = await SearchYourSchool.isDisplayed();
 
    })

    it.skip('TC_005 Verify that When user click on "Forgot Password?" then user navigates to Forgot Password page', async function() {
        this.timeout(30000);
        await driver.sleep(10000);
        let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();
  
        let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code"));
		await EnterSCtext.sendKeys("DEMOIN");

        let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
		await ContinueButton1.click();

        let ForgotPasswordbtn = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_forgot_password"))
        await ForgotPasswordbtn.click();
        // Assert that the user is navigated to the Forgot Password page
        let ForgotPasswordText = await driver.findElement(By.id("com.franciscan.ecare_pro:id/label_forgot_password_"))
        //assert.strictEqual(await ForgotPasswordText.getText(),"Forgot Password?"); 
        const actualText = await ForgotPasswordText.getText();
       assert.strictEqual(actualText, 'Forgot Password?');
})
it.skip('TC_006 Verify that When user login into application with enter invalid username and click on continue then user get an error message', async function() {
    this.timeout(30000);
    await driver.sleep(10000);  
     let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
		await NextButton.click();
    // Assert that the user is navigated to the Enter School Code screen
        let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code")); 
        await EnterSCtext.sendKeys("DEMOIN");
        let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton1.click();
        let Enterusernametext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textUserName"));
        await Enterusernametext.sendKeys("invaliduser");
        let ContinueButton2 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton2.click();
        let ErrorMessage = await driver.findElement(By.id("com.franciscan.ecare_pro:id/snackbar_text"));
        assert.strictEqual(await ErrorMessage.getText(),"Invalid username");
    })    

it.skip('TC_007 Verify that When user login into application with enter valid username and inavalid password then user get an error message', async function() {
    this.timeout(30000);
    await driver.sleep(10000);  
     let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();
    // Assert that the user is navigated to the Enter School Code screen
        let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code")); 
        await EnterSCtext.sendKeys("DEMOIN");
        let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton1.click();
        let Enterusernametext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textUserName"));
        await Enterusernametext.sendKeys("sf001");
        let ContinueButton2 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton2.click();
        let Enterpasstext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textPassword"));
        await Enterpasstext.sendKeys("invalidpassword");
        let ContinueButton3 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton3.click();
        let ErrorMessage = await driver.findElement(By.id("com.franciscan.ecare_pro:id/snackbar_text"));
        assert.strictEqual(await ErrorMessage.getText(),"Invalid password");
    })
    it.skip("TC_008 Verify that When user click on 'Change School>'then user is navigates to Enter School Code screen", async function() {
    this.timeout(30000);
    await driver.sleep(10000);
    let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();  
     let EnterSCtext1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code")); 
    await EnterSCtext1.sendKeys("DEMOIN");
    let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
     await ContinueButton1.click();     
    let ChangeSchoolBtn = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_find_school_college"));
        await ChangeSchoolBtn.click();   
    // Assert that the user is navigated to the Enter School Code screen
    let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/title"));
    assert.strictEqual(await EnterSCtext.getText(),"Enter School Code");
})
it.skip("TC_009 Verify that when user click on 'Previous' button then user is navigated password field to username field", async function() {
    this.timeout(30000);
    await driver.sleep(10000);
    let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();  
     let EnterSCtext1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code")); 
    await EnterSCtext1.sendKeys("DEMOIN");
    let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
     await ContinueButton1.click();     
    let Enterusernametext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textUserName"));
        await Enterusernametext.sendKeys("sf001");
    let ContinueButton2 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton2.click();
   // let Enterpasstext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textPassword"));
   //     await Enterpasstext.sendKeys("Francis1988");
    let PreviousBtn = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_previous"));
        await PreviousBtn.click();
    // Assert that the user is navigated to the username field
    assert.strictEqual(await Enterusernametext.getText(),"sf001");
})
it.skip("TC_010 Verify that when user click on 'Help' button user navigates to Help Screen", async function() {
    this.timeout(30000);
    await driver.sleep(10000);
    let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();  
     let EnterSCtext1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code")); 
    await EnterSCtext1.sendKeys("DEMOIN");
    let ContinueButton1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
     await ContinueButton1.click();     
   let HelpBtn = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_help"));
        await HelpBtn.click();
    // Assert that the user is navigated to the Help Screen
    let HelpText = await driver.findElement(By.xpath("//android.widget.TextView[@text='Help']"));
    assert.strictEqual(await HelpText.getText(),"Help");
})
})
