

function InputView({inputName, inputDescription, inputTime, setTemplate, setTaskList}) {
    console.log(inputDescription,  inputName, inputTime)
    console.log(setTemplate)

    return(
        <div className="row">
            <div className={`offset-3 col-5 stickyNoteItem p-5`}>
                <form onSubmit={setTaskList} >
                    <div className="d-flex">
                        <input className="m-2" type="text" placeholder="Title" name="name" onChange={setTemplate} value={inputName} />
                    </div>
                    <input className="m-2" type="time" name="timeDue" onChange={setTemplate} value={inputTime} id="" />
                    <input className="m-2" type="text" placeholder="Description" name="description" onChange={setTemplate} value={inputDescription}/>
                    <button className="m-2">Submit</button>
                </form>
            </div>
        </div>
    )
}

export default InputView