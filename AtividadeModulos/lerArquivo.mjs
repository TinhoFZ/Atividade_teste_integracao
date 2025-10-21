import fs from "fs";

function lerArquivo(nome) {
    fs.readFile(`./${nome}`, "utf8", (err, data) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log(data);
        return "" + data;
    });
}

export default lerArquivo;
