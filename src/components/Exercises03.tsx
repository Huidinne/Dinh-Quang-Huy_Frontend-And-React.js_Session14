import { Component } from "react";

interface CompanyState {
  company: string;
}

export default class Exercises03 extends Component<{}, CompanyState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      company: "Rikkei Academy",
    };
  }
  changeCompany = () => {
      this.setState((prevState) => ({
          company: prevState.company === "Rikkei Academy" ? "RikkeiSoft" : "Rikkei Academy"
    }));
  };

  render() {
    return (
      <div>
        <h2>Company: {this.state.company}</h2>
        <button onClick={this.changeCompany}>Change state</button>
      </div>
    );
  }
}
