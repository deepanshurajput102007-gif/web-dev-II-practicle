function Likebutton() {
    const [ like , setlikes] = useState(0)

}
  return(
    <button onClick={() =>{
        setlikes(Likes+ 1);
        alert("button clicked")
    }}>{like}
    
    </button>
  