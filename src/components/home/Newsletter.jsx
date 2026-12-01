import classes from './Newsletter.module.css';

const Newsletter = () => {
  const handleSubmit = (event) => {
    event.preventDefault();

    const email = event.target.email.value;

    console.log('Email đăng ký:', email);
  };

  return (
    <section className={classes.newsletter}>
      <div className={classes.container}>
        {/* Nội dung bên trái */}
        <div className={classes.content}>
          <h3 className={classes.title}>
            LET'S BE FRIENDS!
          </h3>

          <p className={classes.description}>
            Nisi nisi tempor consequat laboris nisi.
          </p>
        </div>

        {/* Form bên phải */}
        <form
          className={classes.form}
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            className={classes.input}
            required
          />

          <button
            type="submit"
            className={classes.button}
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;