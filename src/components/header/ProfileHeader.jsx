import { ProfilePicture } from "./ProfilePicture";
import styles from "./ProfileHeader.module.css";
import profileImage from "../../assets/young_me.png";
import { ProfileName } from "./ProfileName";

const ProfileHeader = () => {
  return (
    <>
      <div className={styles.profileHeader}>
        <ProfilePicture picture={profileImage} />
        <ProfileName descName={"Thiago"} />
      </div>
    </>
  );
};

export { ProfileHeader };
