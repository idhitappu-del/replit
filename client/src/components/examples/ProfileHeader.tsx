import ProfileHeader from "../ProfileHeader";
import profileImage from "@assets/stock_images/professional_softwar_655ff4b4.jpg";

export default function ProfileHeaderExample() {
  return (
    <ProfileHeader
      name="Goutham Kumar Punati"
      email="goutham2547@gmail.com"
      phone="+91-8893889455"
      githubUrl="https://github.com"
      linkedinUrl="https://linkedin.com"
      summary="Software engineer with a background in game development, AI/ML, system optimization, and user-centric design, experienced in building GPU-driven rendering systems and intelligent agents. Adept at collaborating across teams to deliver scalable solutions under strict timeline."
      imageUrl={profileImage}
    />
  );
}
