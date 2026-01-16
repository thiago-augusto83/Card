import styles from "./Buttons.module.css";

const Buttons = ({ description }) => {
  return (
    <>
      <div>
        <button className={styles.buttons}>{description}</button>
      </div>
    </>
  );
};

export { Buttons };
