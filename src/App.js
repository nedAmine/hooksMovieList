import './App.css';
import MovieList from './Components/MovieList';
import Form from 'react-bootstrap/Form';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import Filter from './Components/Filter';

function App() {
  
  //declar movies
  const [movies, setMovies] = 
  useState([{title:"Mortal Combat", description:"Unknown plot. Feature film inspired by the hit video game.", 
    posterURL:"https://static.wikia.nocookie.net/mkwikia/images/7/7b/Mortal_Kombat_II_Character_Posters_09.jpg", 
    rating:4}]);

  //filter 
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);  
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
    (filterRating === 0 || movie.rating >= filterRating)
  );

  //declar new movie data
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(1);

  //function to add new movie to movies list
  const addMovie = () => {
    //check if title and description not empty
    if (title.trim() !== "" && description.trim() !== "") {
      const newMovie = {
        title,
        description,
        posterURL,
        rating
      }

      //add new movie to the current movies array
      setMovies([...movies, newMovie]);
      
      //initializing inputs
      setTitle("");
      setDescription("");
      setPosterURL("");
      setRating(1);
    }
    else{
      alert('Title and description are required!')
    }
  }

  //functions to set new movie data
  const setNewTitle = (value) => {
    setTitle(value);
  }
   const setNewDescription = (value) => {
    setDescription(value);
  }
   const setNewPosterURL = (value) => {
    setPosterURL(value);
  }
   const setNewRating = (value) => {
    setRating(value);
  }

  return (
    <div className="App">
      <header className="App-header">
        {/*Add new movie Form*/}
        <Form className='mForm'>
          <Form.Group className="mb-3">
            <Form.Label>Add new movie</Form.Label>
            <input className='form-control' placeholder="Movie title" value={title}
              onChange={(e) => setNewTitle(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <input className='form-control' placeholder="Movie description" value={description}
               onChange={(e) => setNewDescription(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <input className='form-control' placeholder="Image url" value={posterURL}
               onChange={(e) => setNewPosterURL(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <label className='labelTitle' htmlFor="rate-select">Rate</label>&nbsp;&nbsp;
            <select className='form-control' name="rates" id="rate-select" value={rating}
               onChange={(e) => setNewRating(e.target.value)}>
              <option value="1">⭐</option>
              <option value="2">⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="5">⭐⭐⭐⭐⭐</option>
            </select>
          </Form.Group>
          <button type='button' className='btn btn-warning' onClick={addMovie}>Ajouter</button>
        </Form>

        {/*movies filter*/}
        <Filter filterTitle={filterTitle} setFilterTitle={setFilterTitle} filterRating={filterRating}
          setFilterRating={setFilterRating} />

        {/*display Movie List*/}
        <MovieList movies={filteredMovies} />
      </header>
    </div>
  );
}

export default App;
