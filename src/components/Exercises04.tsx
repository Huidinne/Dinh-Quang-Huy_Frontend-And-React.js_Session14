import { Component } from "react";

interface SloganState {
  slogan: string;
}

export default class Exercises04 extends Component<{}, SloganState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      slogan: "Học code để đi làm",
    };
  }

  changeSlogan = () => {
    this.setState({
      slogan: "Học code sẽ thành công. Cố lên!!!",
    });
    console.log("State đã đổi:", this.state.slogan);
  };
    
  shouldComponentUpdate(_nextProps: {}, _nextState: SloganState) {
    return false;
  }

  render() {
    return (
      <div>
        <h2>Slogan: "{this.state.slogan}"</h2>
        <button onClick={this.changeSlogan}>Change state</button>
      </div>
    );
  }
}
