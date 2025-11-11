import UserClass from "./UserClass";
import UserDataClass from "./UserDataClass";

const About = () => {
  return (
    <div>
      <h1>About</h1>
      <p>This is the about page for the functional </p>
      <UserClass name={"John"} location={"New York"} />
      <UserDataClass name={"Jo"} location={"York"} />
    </div>
  );
};
export default About;
