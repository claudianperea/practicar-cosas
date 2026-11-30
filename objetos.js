const cuenta = {
    titular: "Claudia Perea",
    saldo: 100000,
    historial: [],

    depositar (cantidad) {
        if (cantidad <= 0) {
            console.log("cantidad invalidada")
        } else{
            this.saldo += cantidad;
        }
    },
    consultarSaldo(){
        console.log(this.saldo);
    },
    retirar(cantidad) {
        if (cantidad <= 0) {
        console.log("cantidad invalidada")
        } 
        else if (this.saldo < cantidad){
        console.log("saldo insuficiente")}
        else{
            this.saldo -= cantidad
        };
        
    },

    transferir(cantidad, destinatario) {
        if (cantidad <= 0) {
            console.log ("cantidad invalida");
        } else if (cantidad > this.saldo) {
            console.log("saldo insuficiente");
        } else {
            this.saldo -= cantidad;
        console.log("transaccion realizada, se tranfirio: " + cantidad + " a " + destinatario ); 
         }
        }

};
cuenta.transferir(30000, "Ana");
cuenta.transferir(90000, "Luis");
cuenta.transferir(20000, "Sara");

cuenta.consultarSaldo();