function ProjectLists(){
    const lists = [
        {id:1, name:"React App"},
        {id:2, name:"Portfolio"},
        {id:3, name:"Todo App"}
    ]
    return (
        <div>
            <h1 className="headTittle">PROJECT LISTS</h1>
            <ul>
                {lists.map((list)=>
                <li key={list.id} className="projectList">{list.name}</li>
                )}
            </ul>
        </div>
    )
}
export default ProjectLists