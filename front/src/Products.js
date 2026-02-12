import {useEffect,useState} from "react";

export default function Products(){

  const [products,setProducts]=useState([]);
  const [name,setName]=useState("");

  useEffect(()=>{
    fetch("http://localhost:3001/api/products")
    .then(r=>r.json())
    .then(setProducts);
  },[]);


  const add = async ()=>{

    await fetch("http://localhost:3001/api/add-product",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({name})
    });

    window.location.reload();
  };

  return(
    <div>
      <h2>Produits</h2>

      {products.map(p=>(
        <div key={p.id}>
          {/* ❌ FAILLE XSS */}
          {/* on affiche direct sans filtrer */}
          <span dangerouslySetInnerHTML={{__html:p.name}}/>
        </div>
      ))}

      <h3>Admin ajouter produit</h3>
      <input onChange={e=>setName(e.target.value)}/>
      <button onClick={add}>add</button>
    </div>
  )
}
