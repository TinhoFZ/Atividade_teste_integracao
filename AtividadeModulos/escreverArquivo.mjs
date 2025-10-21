import fs from "fs";

function escreverArquivo(nome, texto) {
    fs.writeFile(`./${nome}`, texto , (err) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log("Dados adicionados ao arquivo com sucesso!");
    })
}

export default escreverArquivo;