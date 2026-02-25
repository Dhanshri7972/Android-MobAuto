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
    it('TC_001 Verify that When user login into application with enter valid username and valid password then user is login successfully', async function() { 
        this.timeout(120000);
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
       
        let MenuButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/navigation_bar_item_content_container"));
		await MenuButton.click();
        let logoutbutton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_logout"))
        await logoutbutton.click();

        let okButton = await driver.findElement(By.id("android:id/button1"));
		await okButton.click();
})


 it('TC_002 Verify that When user login into application with invalid school code/Username/Password then user get an validation message message', async function() { 
    this.timeout(120000);
    await driver.sleep(30000);   
        let NextButton = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn"));
        await NextButton.click();
        let EnterIVSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code"));
        await EnterIVSCtext.sendKeys("ABCDEF")
        let ContinueButton11 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton11.click();
        let ErrorMessage = await driver.findElement(By.id("com.franciscan.ecare_pro:id/snackbar_text"));
        assert.strictEqual(await ErrorMessage.getText(),"Please enter a valid school code.");
        //write code for clear text
        await EnterIVSCtext.clear();
         let EnterSCtext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/text_institution_code"));
         await EnterSCtext.sendKeys("DEMOIN");
         let ContinueButton12 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
         await ContinueButton12.click();
            let EnterIVusernametext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textUserName"));
        await EnterIVusernametext.sendKeys("abcde");
        let ContinueButton13 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton13.click();
        let ErrorMessage1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/snackbar_text"));
        assert.strictEqual(await ErrorMessage1.getText(),"Invalid username");
        //write code for clear text
        await EnterIVusernametext.clear();
        let Enterusernametext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textUserName"));
        await Enterusernametext.sendKeys("sf001");
        let ContinueButton14 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton14.click();
        let EnterIVpasstext = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textPassword"));
        await EnterIVpasstext.sendKeys("abc123");
        let ContinueButton15 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"));
        await ContinueButton15.click();
        let ErrorMessage2 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/snackbar_text"));
        assert.strictEqual(await ErrorMessage2.getText(),"Invalid password");       
        //write code for clear text
        await EnterIVpasstext.clear();
         let Enterpasstext1 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/textPassword"));
         await Enterpasstext1.sendKeys("Francis1988");
         //write code for waiting 30 sec
         await driver.sleep(30000); 
          let ContinueButton19 = await driver.findElement(By.id("com.franciscan.ecare_pro:id/btn_continue"),15000);
        await ContinueButton19.click();
     })
})
