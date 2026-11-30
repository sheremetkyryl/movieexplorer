import styles from "./SearchInput.module.css";
import { Component } from "react";

// export default function SearchInput() {
//   return (
//     <input
//       className={styles.search}
//       type="search"
//       placeholder="Search movies..."
//     ></input>
//   );
// }

export default class SearchInput extends Component {

  handleChange = (e) => {
    this.props.onChange(e.target.value)
  };

  render() {
    const { value } = this.props
    return (
      <>
        <input
          className={styles.search}
          value={value}
          onChange={this.handleChange}
          type="search"
          placeholder="Search movies..."
        ></input>


        {/* <p>Text: {this.state.text}</p> */}
      </>
    );
  }
}
