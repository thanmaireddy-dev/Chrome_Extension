let myLeads = []

const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render()
}

tabBtn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        myLeads.push({ url: tabs[0].url, completed: false })
        saveAndRender()
    })
})
inputBtn.addEventListener("click", () => {
    if (inputEl.value.trim() === "") return
    myLeads.push({ url: inputEl.value, completed: false })
    inputEl.value = ""
    saveAndRender()
})
deleteBtn.addEventListener("dblclick", () => {
    localStorage.clear()
    myLeads = []
    render()
})
function toggleComplete(index) {
    myLeads[index].completed = !myLeads[index].completed
    saveAndRender()
}

function saveAndRender() {
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render()
}

function render() {
    ulEl.innerHTML = ""

    myLeads.forEach((lead, index) => {
        const li = document.createElement("li")
        if (lead.completed) li.classList.add("completed")

        li.innerHTML = `
            <input 
                type="checkbox" 
                ${lead.completed ? "checked" : ""}
                onclick="toggleComplete(${index})"
            />
            <a target="_blank" href="${lead.url}">
                ${lead.url}
            </a>
        `
        ulEl.appendChild(li)
    })
}
