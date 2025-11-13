export default function RegistrationForm() {
  function handleSubmit(e) {
    e.preventDefault(); // prevent page refresh

    // Create FormData object from submitted form
    const formData = new FormData(e.target);

    // Extract values from FormData
    const name = formData.get("name");
    const email = formData.get("email");

    // Required lab output
    alert(`Submitted: ${name} — ${email}`);
  }

  return (
    <section style={{ padding: "20px", flex: 1 }}>
      <form className="center" onSubmit={handleSubmit} noValidate>

        <label className="textInput" htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required maxLength="50" />
        <br /><br />

        <label className="textInput" htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />
        <br /><br />

        <label className="textInput" htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required minLength="8" />
        <br /><br />

        <label className="textInput" htmlFor="repPassword">Re-type password:</label>
        <input type="password" id="repPassword" name="repPassword" required minLength="8" />
        <br /><br />

        <input type="checkbox" id="buyer" name="buyer" value="buyer" />
        <label htmlFor="buyer">
          I want to buy produce directly from allotment owners.
        </label>
        <br />

        <input type="checkbox" id="seller" name="seller" value="seller" />
        <label htmlFor="seller">
          I want to sell produce from my allotment.
        </label>
        <br /><br />

        <input type="checkbox" id="tos" name="tos" value="tos" required />
        <label htmlFor="tos">
          I agree to the <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>.
        </label>
        <br /><br />

        <button type="submit">Register</button>
        <a href="#">Learn more</a>

      </form>
    </section>
  );
}
