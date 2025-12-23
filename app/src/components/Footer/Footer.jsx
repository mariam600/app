export default function Footer() {
  return (
    <>
      <footer className="text-white text-center">
        <div className="container">
          <div className="row">

            <div className="col-md-4">
              <h4>LOCATION</h4>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            <div className="col-md-4">
              <h4>AROUND THE WEB</h4>
              <div className="d-flex justify-content-center gap-3 social-icons">
                <span><i className="fa-brands fa-facebook-f"></i></span>
                <span><i className="fa-brands fa-twitter"></i></span>
                <span><i className="fa-brands fa-linkedin-in"></i></span>
                <span><i className="fa-solid fa-globe"></i></span>
              </div>
            </div>

            <div className="col-md-4">
              <h4>ABOUT FREELANCER</h4>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>

          </div>
        </div>
      </footer>

    <div className="footer-bottom text-white text-center py-4">
  Copyright © Your Website 2021
</div>

    </>
  );
}
