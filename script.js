const calculateTip = () => {
    const billAmount = parseFloat(document.getElementById('billAmount').value) ;
    
    const tipPercent = parseFloat(document.getElementById('tipPercent').value) ;

    if(isNaN(billAmount) || isNaN(tipPercent) ){
       const result = document.getElementById('tip-show-div');
       result.textContent = 'Please enter a valid number';
       return;
    }

    const tipAmount = (billAmount * tipPercent) / 100 ;
    const totalAmount = billAmount + tipAmount ;

    document.getElementById('tip-show-div').innerHTML = `
         <p> Tip Amount : $${tipAmount.toFixed(2) } </p>
         <p> Total Amount : $${totalAmount.toFixed(2) } </p>
    `


    

}