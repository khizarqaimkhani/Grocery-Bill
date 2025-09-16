function billingSlip() {
    console.log("🌟 Welcome to Grocery Store 🌟");

  
    let riceRate = 200;
    let chickenRate = 600;
    let sugarRate = 150;

    
    let item = prompt("Welcome! Aapko kya lena hai?");

    if(item === "rice"){
        let qty = prompt("Kitne kg rice chahiye?");
        let total = qty * riceRate;
        console.log("Total Rice Bill = Rs." + total);
        alert("Total = Rs." + total);
    }
    else if(item === "chicken"){
        let qty = prompt("Kitne kg chicken chahiye?");
        let total = qty * chickenRate;
        console.log("Total Chicken Bill = Rs." + total);
        alert("Total = Rs." + total);
    }
    else if(item === "sugar"){
        let qty = prompt("Kitne kg sugar chahiye?");
        let total = qty * sugarRate;
        console.log("Total Sugar Bill = Rs." + total);
        alert("Total = Rs." + total);
    }
    else{
        console.log("❌ Maaf kijiye, yeh item available nahi hai.");
        alert("Item available nahi hai!");
    }

    console.log("🙏 Thanks for shopping! phir aaiye ga. 😊");
}

billingSlip();