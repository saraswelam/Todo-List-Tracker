const list =  document.querySelector('.todolist');
const addButton = document.querySelector('.Add');
const completebutton = document.querySelector('.completed');
const Activebutton = document.querySelector('.Active');
const inputElement= document.querySelector('.inputform');
const Allbutton = document.querySelector('#All');
addButton.addEventListener('click',Add);
let toDoArray = [];
function render(toDoArray){
    list.innerHTML='';
    for(let i=0; i<toDoArray.length;i++){
    let divElement = document.createElement('div');
    let listElement = document.createElement('li');
    listElement.textContent=toDoArray[i].input;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!toDoArray[i].completed;
    checkbox.addEventListener('change', () => {
      toDoArray[i].completed = checkbox.checked;
      render(toDoArray);        
    });
    let deleteButton = document.createElement('button');
    deleteButton.textContent='Delete';
    deleteButton.addEventListener('click', function () {
            toDoArray.splice(i, 1); 
            render(toDoArray); 
        });
    divElement.appendChild(checkbox);
    divElement.appendChild(listElement);
    divElement.appendChild(deleteButton);
    list.appendChild(divElement);
}
}
function Add()
{
let input=inputElement.value;
list.innerHTML='';
toDoArray.push({input, completed: false});
render(toDoArray);
inputElement.value = '';
}
Allbutton.addEventListener('click',() => render(toDoArray))

function Completed(){
    list.innerHTML='';
    for(let i=0; i<toDoArray.length;i++){
        if(toDoArray[i].completed){
        let divElement = document.createElement('div');
        let listElement = document.createElement('li');
        listElement.textContent=toDoArray[i].input;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = !!toDoArray[i].completed;
        checkbox.addEventListener('change', () => {
        toDoArray[i].completed = checkbox.checked;
        render(toDoArray);        
        });
        let deleteButton = document.createElement('button');
        deleteButton.textContent='Delete';
        deleteButton.addEventListener('click', function () {
                toDoArray.splice(i, 1); 
                render(toDoArray); 
            });
        divElement.appendChild(checkbox);
        divElement.appendChild(listElement);
        divElement.appendChild(deleteButton);
        list.appendChild(divElement);
        }
    }
}
completebutton.addEventListener('click',Completed)
function Active(){
    list.innerHTML='';
    for(let i=0; i<toDoArray.length;i++){
        if(!toDoArray[i].completed){
        let divElement = document.createElement('div');
        let listElement = document.createElement('li');
        listElement.textContent=toDoArray[i].input;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = !!toDoArray[i].completed;
        checkbox.addEventListener('change', () => {
        toDoArray[i].completed = checkbox.checked;
        render(toDoArray);        
        });
        let deleteButton = document.createElement('button');
        deleteButton.textContent='Delete';
        deleteButton.addEventListener('click', function () {
                toDoArray.splice(i, 1); 
                render(toDoArray); 
            });
        divElement.appendChild(checkbox);
        divElement.appendChild(listElement);
        divElement.appendChild(deleteButton);
        list.appendChild(divElement);
        }
    }
}
Activebutton.addEventListener('click',Active)
