export default function Login() {
  return (
    <>

      <div className="page">

        <h2>Login</h2>

        <img src="/images/img9.jpg" width={120} />

        <div className="form-container">

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Login submitted");
            }}
          >

            <div>
              <label>Email</label>
              <input type="email" />
            </div>

            <div>
              <label>Password</label>
              <input type="password" />
            </div>

            <button type="submit">Login</button>

          </form>

        </div>

      </div>

    </>
  );
}