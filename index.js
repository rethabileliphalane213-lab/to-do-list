const todoInput=document.getElementById("todo")
const todoBtn=document.getElementById("btn")
const mainItems=document.getElementById("main")

const todoArray=[]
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

appendToMain()

})


function appendToMain(){
    const returnSavedItems=localStorage.getItem("todo")
    const savedItems=JSON.parse(returnSavedItems)
    if(!savedItems){
        return []
    }
    savedItems.forEach(item => {
        const deleteBtn=document.createElement("button")
        const p=document.createElement("p")
        p.textContent=item
        const input=document.createElement("input")
        input.type="checkbox"
      mainItems.append(input,p)  
      deleteBtn.addEventListener("click",()=>{
        document.deleteE
      })
    });
}

