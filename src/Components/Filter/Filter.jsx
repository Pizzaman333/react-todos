import { Component } from "react";
import PropTypes from "prop-types";
import styles from "./Filter.module.scss";

export class Filter extends Component {
  handleFilterChange = (e) => {
    this.props.onFilterChange(e.target.value);
  };

  render() {
    return (
      <div className={styles.filterContainer}>
        <h2>Filter by name</h2>
        <input
          type="text"
          placeholder="Search tasks..."
          value={this.props.filter}
          onChange={this.handleFilterChange}
        />
      </div>
    );
  }
}

Filter.propTypes = {
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};
