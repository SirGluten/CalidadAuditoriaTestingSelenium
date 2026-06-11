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

        const carritoAntes = await driver.findElement(
            By.css('[aria-label="Cart page"]')
        );

        await espresso.click();

        await driver.sleep(500);
        
        const antes = await carritoAntes.getText();
        
        console.log("Refrescando página...");

        await driver.navigate().refresh();

        await driver.sleep(2000);

        const carritoDespues = await driver.findElement(
            By.css('[aria-label="Cart page"]')
        );

        const despues = await carritoDespues.getText();

        if (antes != despues) {
            throw new Error(
                `El carrito no persiste (antes: ${antes}, después: ${despues})`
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
