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

        let totalDepositado = 0;
        let totalTransferido = 0;    
        let totalRetirado = 0;
        for (const movimiento of this.historial) {
            if (movimiento.tipo === "deposito") {
                totalDepositado += movimiento.cantidad;

            } else if (movimiento.tipo === "Retiro") {
                totalRetirado += movimiento.cantidad;

            } else if (movimiento.tipo === "transferencia") {
                totalTransferido += movimiento.cantidad;
            }
        }
    },

    movimientoMayor() {
        let movimientoMayor = this.historial[0];
        for (const movimiento of this.historial) {
            if(movimiento.cantidad > movimientoMayor.cantidad){
                movimientoMayor = movimiento;
            }
        }
        return movimientoMayor;
    }

};


cuenta.depositar(50000);
cuenta.depositar(20000);
cuenta.retirar(10000);
cuenta.transferir(15000, "Ana");

console.log(cuenta.movimientoMayor());