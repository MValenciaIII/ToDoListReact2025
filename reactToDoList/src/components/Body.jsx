import ToDoItem from "./ToDoItem"
import InputView from "./InputView";
import list from "../toDoListData (1)"
import { use, useState } from "react";

function Body({viewValue}) {
    //! The reason I do not want to create this useState here is because I have no access to the HEADER to change the Value.
    //const [view, setView] = useState(false)
    console.log(viewValue)

    //? Since the ToDo list data isn't needed anywhere else, we can make the State array here
    const [toDoData, setToDoData] = useState([])
    const [toDoTemplate, setToDoTemplate] = useState({
        name: "",
        description:"",
        timeDue: "",
        done: false
    })

    function handleEvent(event) {
        console.log(event)
        const {name, value, checked, type} = event.target

        setToDoTemplate(
            prevToDoTemplate => {
                return {
                    ...prevToDoTemplate,
                    [name]: type ===  "checkbox" ? checked : value
                }
            }
        )
    }

    function handleSubmit(event) {
        event.preventDefault();

        setToDoData(prevToDoData => [...prevToDoData, toDoTemplate])

        setToDoTemplate({
            name: "",
            description:"",
            timeDue: "",
            done: false
        })
    }
    

    const itemList = toDoData.map(
        (currentItem) => {
            return <ToDoItem itemName={currentItem.name} itemDesc={currentItem.description} itemDue={currentItem.timeDue} itemComplete={currentItem.done}  />
        }
    )

    return(
        <section role="main" >
            <div className="row stickyNoteRow">
                {/* //? Conditional Rendering based on a True or false value to input/itemlist view */}
                {/* {itemList} */}
                {viewValue ? <InputView inputName={toDoTemplate.name} inputDescription={toDoTemplate.description} inputTime={toDoTemplate.timeDue} setTemplate={handleEvent} setTaskList={handleSubmit} /> : itemList }
            </div>
        </section>
    )
}

export default Body