import styles from "./ContactForm.module.css";
import Button from "../Button/Button";

import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiOutlineMailOpen } from "react-icons/hi";

const ContactForm = () => {
  return (
    <section className={styles.container}>
      
      {/* Left Side */}
      <div className={styles.contact_form}>

        <div className={styles.top_btn}>
          <Button
            text="VIA SUPPORT CHAT"
            icon={<MdMessage />}
          />

          <Button
            text="VIA CALL"
            icon={<FaPhoneAlt />}
          />
        </div>

        <div className={styles.emailBtn}>
          <Button
            isOutline
            text="VIA EMAIL FORM"
            icon={<HiOutlineMailOpen />}
          />
        </div>

        <form>

          <div className={styles.form_control}>
            <label>Name</label>
            <input type="text" />
          </div>

          <div className={styles.form_control}>
            <label>Email</label>
            <input type="email" />
          </div>

          <div className={styles.form_control}>
            <label>Message</label>
            <textarea rows="7"></textarea>
          </div>

          <div className={styles.submit}>
            <Button text="SUBMIT" />
          </div>

        </form>

      </div>

      {/* Right Side */}


    <div className={styles.contact_image}>
        <img
            src="/images/img-illustration.png"
            alt="Contact"
        />
    </div>

  

    </section>
  );
};

export default ContactForm;