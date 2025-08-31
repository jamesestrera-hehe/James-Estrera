function isValidPassword(password) {
    let upperCount = 0;
    let hasdigit = false;
    let hasSymbols = false;

    for(let ch of password) {
        if( ch >= "A" && ch <= "Z"){
             upperCount++;
        }else if (ch >= 0 && ch <= 9){
            hasdigit = true;
        }else if ("_!?*".includes(ch)){
            hasSymbols = true;
        }
    }
    return upperCount >= 3 && hasdigit && hasSymbols;
}

console.log(isValidPassword("PASsword123!"));
console.log(isValidPassword("pass"));