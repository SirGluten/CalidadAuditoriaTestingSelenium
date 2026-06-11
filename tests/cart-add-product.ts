import "chromedriver";
import { Builder, By } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

async function testAgregarMultiplesProductos() {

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

        console.log("Click Espresso"); 

        await espresso.click();
        await driver.sleep(500); 

        console.log("Click Cappuccino");
        await cappuccino.click();
        await driver.sleep(500);
        
        console.log("Click Latte");
        await latte.click(); 
        await driver.sleep(500); 

        const totalElement = await driver.findElement(
            By.xpath("//*[contains(text(),'Total:')]")
        );

        const textoTotal = await totalElement.getText();

        console.log("Total mostrado:", textoTotal);

        if (!textoTotal.includes("45")) {
            throw new Error(
                `Total incorrecto. Esperado: 45, Obtenido: ${textoTotal}`
            );
        }

        console.log("Total verificado correctamente");

        console.log("TEST OK"); 
 
    } catch (error) { 
 
        console.log("ERROR:"); 
        console.log(error); 
 
    } finally { 
 
        console.log("Cerrando navegador"); 
 
        await driver.quit(); 
 
    } 
} 
testAgregarMultiplesProductos();

/*
Automatizar: 
● Espresso 
● Cappuccino 
● Latte 
Verificar total. 
*/