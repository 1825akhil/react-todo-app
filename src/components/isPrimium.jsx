function Premium(){
    const isPrimium = true
    return(
        <div>
            <h1>User Dashboard</h1>
            {isPrimium && <p>You're a Premium User</p>}
        </div>
    )
}
export default Premium