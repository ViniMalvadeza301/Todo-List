const addButton = document.getElementById("addButton");
const input = document.getElementById("input");

const tasks = [];

input.addEventListener("keydown",(event) => { //Chamando a função e adicionando tarefas ao array.
    if (event.key === "Enter") {
        const task = document.getElementById("input").value.trim();
        if (task === "" || task === " ") {
            alert("Tarefa vazia! Tente Novamente.");
            task.value = "";
            return;
        }
        tasks.push(task);
        console.log(tasks);
        input.value = "";
        addToHtml();
    }
    
});

addButton.addEventListener("click", () => { //Chamando a função e adicionando tarefas ao array.
        const task = document.getElementById("input").value.trim();
        if (task === "" || task === "") {
            alert("Tarefa vazia! Tente Novamente.");
            task.value = "";
            return;
        }
        tasks.push(task);
        console.log(tasks);
        input.value = "";
        addToHtml();
});

function addToHtml() { //Função que renderiza o HTML.
    const selectContainer = document.getElementById("tasksContainer");
    selectContainer.classList = "containerTasks";
    selectContainer.innerHTML = "";

    tasks.forEach((element, index) => {
        const divFilhaParaInput = document.createElement("div");
        divFilhaParaInput.classList = "tasksClass";
        /* Criamos a div que vai ser pai do input e filha do container
        ja que o input não pode ser elemento pai.*/
        const createInput = document.createElement("input");
        createInput.value = element;
        createInput.readOnly = true;
        createInput.classList = "input"
        // Criamos o input e já recebe o nome.
        const createDivEditar = document.createElement("div");
        createDivEditar.classList = "separar";
        // Criamos uma div que tera os dois botões para fim de estilização.
        const createEditButton = document.createElement("button");
        createEditButton.innerHTML = `<i class="ri-pencil-line"></i>`;
        // Criamos o botão de editar.
        const createDeleteButton = document.createElement("button");
        createDeleteButton.innerHTML = `<i class="ri-delete-bin-line"></i>`;
        // Criamos o botão de deletar.
        selectContainer.appendChild(divFilhaParaInput);
        divFilhaParaInput.appendChild(createInput);
        divFilhaParaInput.appendChild(createDivEditar);
        createDivEditar.appendChild(createEditButton);
        createDivEditar.appendChild(createDeleteButton);

        // Adicionar ouvidores de evento para editar e deletar
        createEditButton.addEventListener("click", () => {
            createInput.readOnly = false; // pode editar
            createInput.focus();
            createInput.addEventListener("keydown", (event) => {
                if (event.key === "Enter") {
                    tasks[index] = createInput.value;
                    createInput.readOnly = true;
                    console.log(tasks);
                }
            })
        });
        createDeleteButton.addEventListener("click", () => {
            tasks.splice(index,1);
            addToHtml();
            console.log(tasks);
        });
    });
    
}
