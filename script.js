function converter(){
        const tempINICIAL = Number(document.querySelector("#temp").value)
        const opcao = Number(document.querySelector("#temperaturas").value)
        const p = document.querySelector(".result p")

        let novaTemp = 0
        switch(opcao){
            case 1:
                 novaTemp = (tempINICIAL * 1.8) + 32
                break;
            case 2:
                 novaTemp = tempINICIAL + 273.15
                break;
            
        }

        p.innerHTML = `${novaTemp.toFixed(2)}`
    }