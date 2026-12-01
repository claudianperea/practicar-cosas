const cuenta = {
    titular: "Claudia Perea",
    saldo: 100000,
    historial: [],
    
    depositar (cantidad) {
        if (cantidad <= 0) {
            console.log("cantidad invalidada")
        } else{
            this.saldo += cantidad;
        this.historial.push({
            tipo: "deposito",
            cantidad: cantidad,
        })
        }

    },
    consultarSaldo(){
        console.log(this.saldo);
    },
    retirar(cantidad) {
        if (cantidad <= 0) {
        console.log("cantidad invalidada");
        } 
        else if (this.saldo < cantidad){
        console.log("saldo insuficiente")}
        else{
            this.saldo -= cantidad;
        this.historial.push({
            tipo: "Retiro",
            cantidad: cantidad,
        });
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

        this.historial.push({
            tipo: "transferencia",
            cantidad: cantidad,
            destinatario: destinatario
        });

        }

        },

    consultarHistorial() {
        for(const movimiento of this.historial){
            console.log(movimiento.tipo + " de " + movimiento.cantidad);
        }
    },

    totalDepositado(){
    let total = 0;
    for (const movimiento of this.historial){
        if (movimiento.tipo === "deposito"){
            total += movimiento.cantidad;
            }
        };
    return total;
    },

    generarReporte() {
        console.log("============ Reporte de cuenta de " + this.titular + " ============");

        console.log("Total depositado: " + this.totalDepositado());

        let totalRetirado = 0;
        for (const movimiento of this.historial){
            if (movimiento.tipo === "Retiro"){
                totalRetirado += movimiento.cantidad;
            }                                       
        }

        let totalTransferido = 0;
        for (const movimiento of this.historial){
            if (movimiento.tipo === "transferencia"){
                totalTransferido += movimiento.cantidad;
            }
        }
    
        console.log("Ya retirado: " + totalRetirado);
        console.log("Ya transferido: " + totalTransferido);
        console.log("Total de movimientos: " + this.historial.length);
        console.log("Saldo actual: " + this.saldo);
    }
};


cuenta.depositar(50000);
cuenta.depositar(20000);
cuenta.retirar(10000);
cuenta.transferir(15000, "Ana");

cuenta.generarReporte();