import React from "react";

class UserDataClass extends React.Component {
  constructor(props) {
    super(props);
    console.log("UserDataConstr");
  }
  componentDidMount() {
    console.log("UserDataComponentDidiMount");
  }
  render() {
    console.log("UserDataRender");
    return <></>;
  }
}
export default UserDataClass;
