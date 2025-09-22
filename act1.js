function checkBalance(amount) {
    return new Promise((resolve, reject) => {
        const balance = 10000;
        if (balance >= amount) {
            resolve ("Balance is sufficient");
        }else {
            reject("insufficient funds");
        }
    });
}

function deductAmount(amount) {
    return new Promise((resolve, reject) => {
        const success = true;
        if (success) {
            resolve("Amount deducted");
        }else{
            reject("Failed to deducted amount");
        }
    });
}

function confirmTransaction(){
    return new Promise ((resolve, reject) => {
        const confirmed = true;
        if (confirmed) {
            resolve ("Transaction comfirmed");
        }else{
            reject("Transaction could not be confirmed");
        }
    });
}

function transferMoney(amount) {
  return checkBalance(amount)
    .then(() => deductAmount(amount))
    .then(() => confirmTransaction())
    .then(() => "Transaction complete")
    .catch(error => Promise.reject(error));
}

transferMoney(2500)
    .then(result => console.log(result))
    .catch(error => console.log("Error:", error));