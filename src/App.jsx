import styles from "../src/App.module.css";
import { ProfileDetails } from "./components/details/ProfileDetails";
import { ProfileHeader } from "./components/header/ProfileHeader";
import { SocialLinks } from "./components/links/SocialLinks";

const App = () => {
  return (
    <>
      <main className={styles.container}>
        <ProfileHeader />
        <ProfileDetails />
        <SocialLinks />
      </main>
    </>
  );
};

export { App };
