import { useState } from "react"


function ToDoItem({itemName, itemDesc, itemDue, itemComplete}) {
    const [completedItem, setCompletedItem] = useState(itemComplete)

    function finishItem() {

        setCompletedItem(prevCompleteItem => !prevCompleteItem)
    }

    return(
        <div className={`col-4 stickyNoteItem p-4 ${completedItem ? "completed" : ""}`}>
            <div className="d-flex">
                <h3 className="me-2">{itemName}</h3>
                <button onClick={finishItem}>X</button>
            </div>
            <p className="me-2 align-items-center">{itemDue}</p>
            <p>{itemDesc}</p>
        </div>
    )
}

export default ToDoItem