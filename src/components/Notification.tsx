import { Component } from "react";
interface NotificationState {}

export default class Notification extends Component<{},NotificationState> {
  componentDidMount() {
    console.log("Component đã được mount!");
  }
  render() {
    return (
      <div>
        <h2>Notification Component</h2>
      </div>
    );
  }
}
