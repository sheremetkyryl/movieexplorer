import { Component } from "react";
import styles from './AddMovieForm.module.css'

export default class AddMovieForm extends Component {

  state = {
    error: "",
    success: ""
  }
  handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e.currentTarget.elements)
    const { name, year, genre, rating} = e.currentTarget.elements
    const movieName = name.value.trim()
    const movieYear = Number(year.value)
    const movieGenre = genre.value.split(",")
    const movieRating = +rating.value
    if(!movieName) {
      this.setState({error: "Вкажіть назву фільму", success: ""})
      return
    } else {
      this.setState({ success: "Успішно"})
    }
    
    const { handleAddMovies } = this.props

    handleAddMovies({ id: Date.now(), name: movieName, release: movieYear, genre: movieGenre, rating: movieRating, type: "movie" })
    e.currentTarget.reset()
  };
  render() {
    const currentYear = new Date().getFullYear();
    return (
      <form className={styles.form} onSubmit={this.handleSubmit}>
        <h3 className={styles.title}>Add Movie</h3>
        <label className={styles.label} htmlFor="">
          Movie Name
          <input className={styles.input} name="name" type="text" placeholder="Interstellar" />
        </label>
        <label className={styles.label} htmlFor="">
          Year{" "}
          <input
          className={styles.input}
            name="year"
            type="number"
            placeholder="Interstellar"
            min={1900}
            max={currentYear}
          />
        </label>
        <label className={styles.label} htmlFor="">
          Genre
          <input className={styles.input} name="genre" type="text" placeholder="Sci-Fi, Drama" />
        </label>
        <label className={styles.label} htmlFor="">
          Rating
          <input
          className={styles.input}
            name="rating"
            type="number"
            placeholder="Interstellar"
            min={1}
            max={5}
          />
        </label>
        {this.state.error && <span>{this.state.error}</span>}
        {this.state.success && <span>{this.state.success}</span>}
        <button className={styles.button} type="submit">Додати фільм</button>
      </form>
    );
  }
}
