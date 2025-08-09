import { InfoIcon } from "lucide-react";
import { Logo } from "../../../../../public/Logo";
import Link from "next/link";
import styles from "./SignUp.module.scss";

const SignUpPage = () => {
  return (
    <div className={styles.signup}>
      <Logo />
      <div>
        <h1 className={styles.signup__title}>Create Your Account</h1>
        <p className={styles.signup__subtitle}>
          Sign up to start organizing your notes and boost your productivity.
        </p>
      </div>
      <form action="" className={styles.form}>
        <div className={styles.form__nameFields}>
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" type="text" required />
          </div>
          <div>
            <label htmlFor="lastname">Lastname</label>
            <input id="lastname" type="text" required />
          </div>
        </div>

        <div className={styles.form__field}>
          <label htmlFor="email">Email Address</label>
          <input id="email" type="email" required />
        </div>

        <div className={styles.form__field}>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" required />
          <p>
            <InfoIcon /> At least 8 characters
          </p>
        </div>

        <button>Sign up</button>
      </form>
      <div>
        <p>Or log in with:</p>
        <button>Google</button>
      </div>
      <p>
        Already have an account? <Link href="/sign-in">Login</Link>
      </p>
    </div>
  );
};

export default SignUpPage;
