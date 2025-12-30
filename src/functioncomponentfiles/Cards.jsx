import offerData from "../data"
export default function(){
    return(
        <section id="card_container">
  {offerData.map(data=>{
    return(
      <div id="card">
        <img  src={data.image} alt="" />
        <div id="desc">
          <h3>{data.title}</h3>
          <p>Min order value {data.minOrder}</p>
          <a href="">view details</a>
          <button>Apply offer</button>
        </div>
      </div>
    )
  })}
  </section>
    )
}