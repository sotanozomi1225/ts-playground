import { save, load } from "./localStrage.ts"

interface User {
  name: string;
  age: number;
}

save<User>("user", { name: "太郎", age: 20 })

const user = load<User>("user")
if (user !== null) {
  console.log(user.name)
}




let count = 0
const countDisplay = document.getElementById("count") as HTMLSpanElement

function updateDisplay(): void {
  countDisplay.textContent = count.toString()
}


function increment(): void {
  count++
  updateDisplay()
}

document.getElementById("btn")?.addEventListener("click", increment)

updateDisplay()