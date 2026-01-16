import styles from "./Details.module.css";

const Details = ({ description }) => {
  return (
    <>
      <div className={styles.descriptionArea}>{description}</div>
    </>
  );
};

export { Details };
