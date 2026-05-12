export default function Signup() {
  return (
    <>

      <div className="page">

        <h2>Create Account</h2>

        <div className="form-container">

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Account Created");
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
              <label>Password</label>
              <input type="password" />
            </div>

            <button type="submit">Sign Up</button>

          </form>

        </div>

      </div>

    </>
  );
}