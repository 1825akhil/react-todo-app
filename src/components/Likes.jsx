import { useState } from "react"
function Likes(){
    const [likes, setLikes] = useState(0)
    function likeIncrease(){
        setLikes(likes + 1)
    }
    return (
        <>
        <div>
        <h1>Likes : {likes}</h1>
        <button onClick={likeIncrease}>Like 👍</button>
        </div>
        </>
    )
}
export default Likes