import React from 'react';
import Card from 'react-bootstrap/Card';
import Star from './Star';

const MovieCard = ({ movie }) => {
    return (
        <>
            <Card className='myCard'>
                {movie.posterURL ? (<Card.Img variant="top" src={movie.posterURL} />) : ''} 
                <Card.Body>
                    <Card.Title>{movie.title}</Card.Title>
                    <p>{movie.description}</p>
                    <Star rating={movie.rating}/>
                </Card.Body>
            </Card>
        </>
    );
}

export default MovieCard;
