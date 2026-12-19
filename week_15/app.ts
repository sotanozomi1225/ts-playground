
import { save, load } from "./storage.ts";

interface Memo {
  id: number;
  text: string;
}

let memos: Memo[] = [];
let nextId: number = 1;

const memoInput = document.getElementById("memoInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const memoList = document.getElementById("memoList") as HTMLUListElement;

function init(): void {
  const saved = load<Memo[]>("memos");

  if (saved !== null) {
    memos = saved;
  }

  if (memos.length > 0) {
    nextId = Math.max(...memos.map(memo => memo.id)) + 1;
  }

  render();
}

function render(): void {
  memoList.innerHTML = "";

  if (memos.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-message";
    emptyLi.textContent = "メモはありません";
    memoList.appendChild(emptyLi);
    return;
  }

  memos.forEach((memo) => {
    const li = document.createElement("li");
    li.textContent = memo.text;


   const textSpan



   const deleteBtn


   li.appendChild
    li.appendChild(deleteBtn)
    memoList.appendChild(Li)

  }

  function adMemo(): void {
    const text = memoInput.value
  }
   


