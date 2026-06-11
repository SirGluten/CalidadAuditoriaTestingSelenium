import "chromedriver";
import { Builder, By } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

async function testAgregarCafe() {

    console.log("Iniciando Selenium...");

    const options = new chrome.Options();

    console.log("Creando driver...");

    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeOptions(options)
        .build();

    console.log("Driver creado");

     try { 
 
        console.log("Abriendo app..."); 
 
        await driver.get("http://localhost:5173"); 
 
        await driver.sleep(3000); 
 
        console.log("Buscando Espresso..."); 
 
        const espresso = await driver.findElement(
            By.css('[data-test="Espresso"]')
        );

         const cappuccino = await driver.findElement( 
            By.css('[data-test="Cappuccino"]') 
        ); 

        const latte = await driver.findElement( 
            By.css('[data-test="Cafe_Latte"]') 
        ); 

        for(let i=100; i>0; i--){
        await espresso.click();
        //await driver.sleep(1); 
        await cappuccino.click();
        //await driver.sleep(1);
        await latte.click(); 
        //await driver.sleep(1); 
        }

         
        const cart = await driver.findElement(
            By.css('[aria-label="Cart page"]')
        );

        const texto = await cart.getText();

        if (!texto.includes("300")) { 
            throw new Error(
                `El carrito no tiene la cantidad esperada (300), tiene: ${texto}`
            );
        }

        console.log("TEST OK"); 
 
    } catch (error) { 
 
        console.log("ERROR:"); 
        console.log(error); 
 
    } finally { 
 
        console.log("Cerrando navegador"); 
 
        await driver.quit(); 
 
    } 
} 
testAgregarCafe();
