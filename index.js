const todoInput=document.getElementById("todo")
const todoBtn=document.getElementById("btn")
const mainItems=document.getElementById("main")

const todoArray=JSON.parse(localStorage.getItem("todo")) || []
appendToMain()

todoBtn.addEventListener("click",(event)=>{
    event.preventDefault()
    if(!todoInput.value){
        return alert("Cannot Enter empty List to the Board")
    }
    const newItem=todoInput.value
    todoArray.push(newItem)
    const stringfy=JSON.stringify(todoArray)
localStorage.setItem("todo",stringfy)
todoInput.value = ""; 
appendToMain()

})


function appendToMain(){
    mainItems.innerHTML=""
    const returnSavedItems=localStorage.getItem("todo")
    const savedItems=JSON.parse(returnSavedItems)
    if(!savedItems){
        return []
    }
    savedItems.forEach((item,index )=> {
        const divConainer=document.createElement("div")
        const deleteBtn=document.createElement("button")
        deleteBtn.innerText="Delete"
        const p=document.createElement("p")
        p.style.display="inline"
        p.textContent=item
        const input=document.createElement("input")
        input.type="checkbox"
        divConainer.append(input,p,deleteBtn)
      mainItems.append(divConainer)  
      deleteBtn.addEventListener("click",(e)=>{
        e.preventDefault()
        todoArray.splice(index,1)
        localStorage.setItem("todo",JSON.stringify(todoArray))
       appendToMain()
      })
    });
}

