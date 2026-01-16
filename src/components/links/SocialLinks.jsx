import { Buttons } from "./Buttons";
import styles from "./SocialList.module.css";

const SocialLinks = () => {
  return (
    <>
      <div className={styles.socialLinks}>
        <Buttons description={"GitHub"} />
        <Buttons description={"Linkedin"} />
        <Buttons description={"Twitter"} />
      </div>
    </>
  );
};

export { SocialLinks };
