


let p = document.querySelector("p");
let input = document.querySelector("input");




const contacts = [
    {        name: "Jean Vitor", number : "(12)3456-7890",},
    {        name: "João Pedro", number : "(09)8765-4321",},
    {        name: "Maria Clara", number : "(11)2233-4455",},
    {        name: "Beatriz Gabriel", number : "(55)6677-8899",},
]


function search() {
    for(let i = 0; i < contacts.length;i++){
        if(input.value.toLowerCase() === contacts[i].name.toLowerCase()){
            p.style.display = "block";
            p.style.backgroundColor = "rgba(0, 255, 0, 0.1)";
            p.style.border = "2px solid green";
            p.style.padding = "10px";
            p.style.borderRadius = "5px";
            p.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
            p.style.transition = "all 0.3s ease-in-out";
            p.style.color = "green";
            p.style.fontSize = "20px";
            p.style.fontWeight = "bold";
            p.style.textAlign = "center";
            p.style.marginBottom = "10px";
            p.style.animationFillMode = "both";
            p.style.animation = "fadeInUp 1s ease 0.2s";
            p.innerHTML = `contato encontrado Nome:${contacts[i].name} Telefone:${contacts[i].number}`;

            break;
        }else {
            p.innerHTML = "contato não encontrado";
            p.style.display = "block";
            p.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
            p.style.border = "2px solid red";
            p.style.padding = "10px";
            p.style.borderRadius = "5px";
            p.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
            p.style.transition = "all 0.3s ease-in-out";
            p.style.color = "red";
            p.style.fontSize = "20px";
            p.style.fontWeight = "bold";
            p.style.textAlign = "center";
            p.style.margin = "20px";
            p.style.animationFillMode = "both";
            p.style.animation = "fadeInUp 1s ease 0.2s";

        }
        
    }
}

