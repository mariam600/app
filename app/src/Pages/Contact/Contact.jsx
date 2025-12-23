export default function Contact() {
  return (
    <section className="text-center py-5 mt-5">
      <div className="container">
        <h2 className="section-title dark-text">CONTACT SECTION</h2>

        <div className="star-line dark-line">
          <i className="fa-solid fa-star dark-text"></i>
        </div>

        <form className="contact-form text-start mt-5">
          <div className="form-group">
            <label>User Name</label>
            <input type="text" className="form-control" />
          </div>

          <div className="form-group">
            <label>User Age</label>
            <input type="number" className="form-control" />
          </div>

          <div className="form-group">
            <label>User Email</label>
            <input type="email" className="form-control" />
          </div>

          <div className="form-group">
            <label>User Password</label>
            <input type="password" className="form-control" />
          </div>

          <button className="btn btn-success px-4">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
