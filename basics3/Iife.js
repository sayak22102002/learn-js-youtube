// Immediately Invoked Function Expressions (IIFE)
// you need to add a semicollan at the end of parenthisis

(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('sayak')
