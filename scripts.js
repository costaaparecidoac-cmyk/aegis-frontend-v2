/* --------------------------------------------------------------------------------------
  Função para obter a lista do servidor via GET
  --------------------------------------------------------------------------------------
*/
const getList = async () => {
  let url = 'http://127.0.0.1:5000/ativos';
  fetch(url, { method: 'get' })
    .then((response) => response.json())
    .then((data) => {
      // Como o backend retorna uma lista simples, iteramos sobre ela
      data.forEach(item => insertList(item.nome, item.quantidade, item.valor))
    })
    .catch((error) => console.error('Error:', error));
}

// Carregamento inicial
getList();

/* --------------------------------------------------------------------------------------
  Função para postar um novo item via POST
  --------------------------------------------------------------------------------------
*/
const postItem = async (inputProduct, inputQuantity, inputPrice) => {
  const formData = new FormData();
  formData.append('nome', inputProduct);
  formData.append('quantidade', inputQuantity);
  formData.append('valor', inputPrice);

  let url = 'http://127.0.0.1:5000/ativo';
  fetch(url, { method: 'post', body: formData })
    .then((response) => response.json())
    .catch((error) => console.error('Error:', error));
}

/* --------------------------------------------------------------------------------------
  Função para deletar um item via DELETE
  --------------------------------------------------------------------------------------
*/
const deleteItem = (item) => {
  let url = 'http://127.0.0.1:5000/ativo?nome=' + encodeURIComponent(item);
  fetch(url, { method: 'delete' })
    .then((response) => response.json())
    .catch((error) => console.error('Error:', error));
}

/* --------------------------------------------------------------------------------------
  Funções de Interface (DOM)
  --------------------------------------------------------------------------------------
*/
const newItem = () => {
  let inputProduct = document.getElementById("newInput").value;
  let inputQuantity = document.getElementById("newQuantity").value;
  let inputPrice = document.getElementById("newPrice").value;

  if (inputProduct === '') {
    alert("Escreva o nome de um ativo!");
  } else if (isNaN(inputQuantity) || isNaN(inputPrice)) {
    alert("Quantidade e valor precisam ser números!");
  } else {
    insertList(inputProduct, inputQuantity, inputPrice);
    postItem(inputProduct, inputQuantity, inputPrice);
    alert("Ativo adicionado ao inventário Aegis!");
  }
}

const insertList = (nameProduct, quantity, price) => {
  var item = [nameProduct, quantity, price];
  var table = document.getElementById('myTable').getElementsByTagName('tbody')[0];
  var row = table.insertRow();

  for (var i = 0; i < item.length; i++) {
    var cell = row.insertCell(i);
    cell.innerHTML = item[i];
  }
  
  // Criação do botão excluir
  let deleteCell = row.insertCell(-1);
  deleteCell.style.textAlign = "center";
  let span = document.createElement("span");
  span.className = "close";
  span.innerHTML = "\u00D7";
  span.onclick = function() {
    if (confirm("Deseja remover este ativo da infraestrutura?")) {
      row.remove();
      deleteItem(nameProduct);
    }
  }
  deleteCell.appendChild(span);

  // Limpa campos
  document.getElementById("newInput").value = "";
  document.getElementById("newQuantity").value = "";
  document.getElementById("newPrice").value = "";
}