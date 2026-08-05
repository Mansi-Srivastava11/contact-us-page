import styles from "./Button.module.css";

const Button = ({ icon, text, isOutline = false }) => {
  return (
    <button
      className={`${styles.button} ${
        isOutline ? styles.outline_button : ""
      }`}
    >
      {icon}
      {text}
    </button>
  );
};

export default Button;