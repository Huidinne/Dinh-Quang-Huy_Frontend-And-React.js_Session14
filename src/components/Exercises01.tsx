import { Component } from "react";
interface Exersice01State {
  userName: string;
}

export default class Exersice01 extends Component<{},Exersice01State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      userName: "Đinh Quang Huy",
    };
  }

  render() {
    return (
      <div>
        <h2>Xin chào, {this.state.userName}</h2>
      </div>
    );
  }
}
