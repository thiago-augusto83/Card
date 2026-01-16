import styles from "./ProfilePicture.module.css";

const ProfilePicture = ({ picture }) => {
  return (
    <>
      <div>
        <img className={styles.image} src={picture} alt="Profile picture" />
      </div>
    </>
  );
};

export { ProfilePicture };
