import "chromedriver";
import { Builder, By } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

async function testEliminarProducto () {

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
 
        const cart = await driver.findElement(
            By.css('[aria-label="Cart page"]')
        );

        for(let i=3; i>0; i--){
            console.log("Click Espresso"); 
            await espresso.click();
            await driver.sleep(500);
        }

        console.log("Click cart"); 
        await cart.click();
        await driver.sleep(2000);
        console.log(await driver.getCurrentUrl());

        const quitarUno = await driver.findElement(
            By.css('[aria-label="Remove one Espresso"]')
        );

        const antes = await cart.getText();
        //parece que no puede ejecutar la siguiente funcion el script, pero si el click normal, aunque no se ve reflejado en la UI, por eso se deja comentado el click normal y se ejecuta el script que fuerza al boton a activarse
        //await quitarUno.click();

        await driver.executeScript(
            "arguments[0].click();",
            quitarUno
        );

        await driver.sleep(1000);

        const despues = await cart.getText();

        if (antes === despues) {
            throw new Error(
                `La cantidad del carrito no cambió`
            );
        }

console.log(`Carrito actualizado: ${antes} -> ${despues}`);

        console.log("TEST OK"); 
 
    } catch (error) { 
 
        console.log("ERROR:"); 
        console.log(error); 
 
    } finally { 
 
        console.log("Cerrando navegador"); 
 
        await driver.quit(); 
 
    } 
} 
testEliminarProducto();

