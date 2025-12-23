export default function Portfolio() {
  return (
    <section className="text-center py-5 mt-5">
      <div className="container">
        <h2 className="section-title dark-text">PORTFOLIO COMPONENT</h2>

        <div className="star-line dark-line">
          <i className="fa-solid fa-star dark-text"></i>
        </div>

        <div className="row mt-4">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="col-md-4 mb-4">
              
             
              <div className="portfolio-item">
                <img
                  src={`/images/portfolio-${item}.png`}
                  className="w-100 rounded"
                  alt="portfolio"
                />

                
                <div className="portfolio-layer">
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
