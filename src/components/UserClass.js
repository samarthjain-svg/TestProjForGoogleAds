import React from "react";
import UserContext from "../common/UserContext";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      count2: {},
    };
    console.log(this.props.name + "constr");
  }
  async componentDidMount() {
    // console.log("compone" + this.props.name);
    const data = await fetch("https://api.github.com//users/ayushsnha");
    const jsondata = await data.json();
  }
  render() {
    const { name, location } = this.props;
    console.log("render" + name);
    const { count, count2 } = this.state;
    return (
      <>
        <button
          onClick={() => {
            this.setState({ count: this.state.count + 1 });
          }}
          // {...(() => console.log("Data"))()}
        >
          Increase Count
        </button>
        <button
          onClick={() => {
            this.setState({ count: this.state.count - 1 });
          }}
        >
          Decrease Count
        </button>
        <h1>Context Here</h1>
        <UserContext.Consumer>
          {(data) => {
            return <h1> {data.loggedIn}</h1>;
          }}
        </UserContext.Consumer>
        <h1>{name}</h1>
        <h2>{location}</h2>
        <h3>Contact</h3>
        <div>{count}</div>
      </>
    );
  }
}

export default UserClass;
