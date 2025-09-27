import { useState } from 'react'
// import './App.css'
import axios from 'axios';
import Swal from "sweetalert2";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [input,setInput]=useState("")
  const [title,setTitle]=useState([])
  const [img,setImage]=useState("")
  const [loader,setLoader]=useState(false)
  const [book,setBook]=useState(true)

async function getdata() {
    try{
      setLoader(true)
      setBook(false)
      const res= await axios.get(`https://openlibrary.org/search.json?q=${input}`)
      console.log(res);
      
     const first10=res.data.docs.slice(0,10);
      setImage(res.data.docs[1].cover_i)
   
      const author=first10.map((auth)=>{
        return auth.author_name?auth.author_name.join(","):"unkown author"
      })
   
      setTitle(author)
      

      const img10=first10.map((img)=>{
          return img.cover_i? `https://covers.openlibrary.org/b/id/${img.cover_i}-L.jpg`:"" 
      })

      setImage(img10)

    } catch(error){
        console.log(error);
        Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Try the Proper name",
        });
    }finally{
      setLoader(false)
      setBook(false)
    }
}

  return (
    <>
    <div className="search-box">
    <input type="text" value={input} onChange={(e)=>{setInput(e.target.value)}} />
    <button onClick={getdata}>Get</button>
    <h3>Search Book.....</h3>
  {/* <Button variant="primary">Click Me</Button>; */}
    </div>
  

     <ul className='card-container'>
       {book &&
    (<h1 style={{margin:"0",height:"1em",color:"#5c4033",fontFamily:"Lucida Sans"}}>Search Book..</h1>)
    }
         {loader &&
    (<h1 style={{margin:"0",height:"1em",color:"#5c4033",fontFamily:"Lucida Sans"}}>Loading...</h1>)
  }

      {title.map((writ,index)=>{
       return <li key={index}>
        <h5> {writ}</h5> 
        <img src={img[index]} className='card-images' alt='filed to load'/>
        </li>
      })}
     </ul>
       
        </>
  )
}

export default App