const fetchapil=async()=>{

    try{
    const res= await fetch('http://localhost:4000/api/tasks/getTasks')
    const data = await res.json()
    {data.map((n)=>{console.log(n)})}
    }catch (err) {
        console.log(err)
    }
}
fetchapil()