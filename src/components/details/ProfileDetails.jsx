import { Details } from "./Details";
import styles from "./ProfileDetails.module.css";

const ProfileDetails = () => {
  return (
    <>
      <div className={styles.profileDetails}>
        <Details description={"Full-stack javascript developer at Acme Inc."} />
        <Details description={"+5511987654321"} />
        <Details description={"thiago@gmail.com"} />
      </div>
    </>
  );
};

export { ProfileDetails };
