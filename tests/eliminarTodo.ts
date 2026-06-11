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

        const cantidad = await driver.findElement(
            By.css(".unit-desc")
        );

        const antes = await cantidad.getText();

        //parece que no puede ejecutar la siguiente funcion el script, pero si el click normal, aunque no se ve reflejado en la UI, por eso se deja comentado el click normal y se ejecuta el script que fuerza al boton a activarse
        //await quitarUno.click();

        await driver.executeScript(
            "arguments[0].click();",
            quitarUno
        );

        await driver.sleep(1000);

        const despues = await cantidad.getText();

        if (antes === despues) {
            throw new Error("La cantidad no cambió");
        }

        console.log(`Cantidad actualizada: ${antes} -> ${despues}`);

        const eliminarTodo = await driver.findElement(
            By.css('[aria-label="Remove all Espresso"]')
        );

        await eliminarTodo.click();
        console.log("todo eliminado"); 

        const carritoVacio = await cart.getText();

        if (!carritoVacio.includes("(0)")){
            throw new Error("El carrito no está vacío");
        }

        console.log("TEST OK"); 
 
    } catch (error) { 
 
        console.log("ERROR:"); 
        console.log(error); 
 
    } finally { 
 
        console.log("Cerrando navegador"); 
 
        //await driver.quit(); 
 
    } 
} 
testEliminarProducto();

