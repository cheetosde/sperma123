const ELEMENT_SELECTOR = '[aria-label="Sprawdź"]'; 

const INTERVAL_MS = 30000; 
console.log("rozszerzenie zaladowano. Skrypt będzie szukał i klikał co 30 sekund.");

function tryClickElement() {
  const element = document.querySelector(ELEMENT_SELECTOR);

  if (element) {
    
    console.log('klik klak');
    
    
    element.click(); 
    
    
    
    console.log('klikniete teraz mozna sie opierdalac dalej');
  } else {
    
    console.log('poszukiwania jacek jaworek trwaja');
  }
}

const clickInterval = setInterval(tryClickElement, INTERVAL_MS);


//easter egg  https://youtu.be/8aYZzUfn43c?si=kaIt9g7Cwi6pZ7qp

