


function Header({viewFunc, viewValue}) {
    console.log(viewValue)
    
    function switchView() {

        viewFunc(prevView => !prevView)
    }
    
    return(
        <section role="banner">
            <div className="row">
                <div className="col-3 align-content-center">
                    <button onClick={switchView}>{viewValue ? "View To Do Items" : "New Item"}</button>
                </div>
                <div className="col-9 text-start">
                    <h1>Mike's To Do list</h1>
                </div>
            </div>
        </section>
    )
}

export default Header