export default function Contact() {
  return (
    <>

      <div className="page">

        <h1>Contact Us</h1>

        <p>
          We would love to hear from you. Reach out to LearnHub for
          course guidance, technical support, or learning assistance.
        </p>

        <div className="card-container">

          {/* CONTACT CARD */}
          <div className="card">

            <img src="/images/img7.png" />

            <h3>Get In Touch</h3>

            <p>
              Our support team is available to help students regarding
              courses, registration, and platform services.
            </p>

            <h4>Phone Numbers</h4>

            <p>03124567891</p>
            <p>03367894512</p>

            <h4>Email</h4>

            <p>support@learnhubacademy.com</p>

            <h4>Follow Us</h4>

            <a href="#">📘 Facebook</a>
            <a href="#">🐦 Twitter</a>
            <a href="#">📸 Instagram</a>

          </div>

          {/* CONTACT FORM */}
          <div className="card">

            <img src="/images/img10.jpg" />

            <h3>Send Message</h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Message Sent Successfully");
              }}
            >

              <div>
                <label>Name</label>
                <input type="text" />
              </div>

              <div>
                <label>Email</label>
                <input type="email" />
              </div>

              <div>
                <label>Message</label>
                <textarea></textarea>
              </div>

              <button type="submit">Send</button>

            </form>

          </div>

        </div>

      </div>

    </>
  );
}