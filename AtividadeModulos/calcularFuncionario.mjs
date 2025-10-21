function calcularSalario(dias) {
    let resultado = (31.25 * dias) * 0.89; 
    console.log(resultado);
    return resultado;
}

export default calcularSalario;