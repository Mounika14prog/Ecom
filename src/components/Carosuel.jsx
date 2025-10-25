export const Carosuel = ()=>{
    return(
        <>
        <div className="container mt-2 mb-2">
            <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="https://images.pexels.com/photos/2832251/pexels-photo-2832251.jpeg" height={'300px'} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="https://images.pexels.com/photos/3014826/pexels-photo-3014826.jpeg" className="d-block w-100"  height={'250px'}  alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="https://images.pexels.com/photos/528426/pexels-photo-528426.jpeg" className="d-block w-100"  height={'250px'}  alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
        </div>
        </>
    )
}