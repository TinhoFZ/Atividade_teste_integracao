import lerArquivo from "./lerArquivo.mjs";
import calcularSalario from "./calcularFuncionario.mjs";
import escreverArquivo from "./escreverArquivo.mjs";


let resultados = `${lerArquivo("lista")} \n ${calcularSalario(10)}`
escreverArquivo("resultados", resultados)