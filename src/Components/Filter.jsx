import React from 'react';

const Filter = ({ filterTitle, setFilterTitle, filterRating, setFilterRating }) => {
    return (
        <>
        <h3>Filter by title or/and rating</h3>
        <div className='filterContainer'>
            <input className='form-control' type='text' placeholder='display all or type title' value={filterTitle}
                onChange={(e) => setFilterTitle(e.target.value)} />
            <select className='form-control'
                value={filterRating}
                onChange={(e) => setFilterRating(Number(e.target.value))}>
                <option value={0}>All ratings</option>
                <option value={1}>⭐ and above</option>
                <option value={2}>⭐⭐ and above</option>
                <option value={3}>⭐⭐⭐ and above</option>
                <option value={4}>⭐⭐⭐⭐ and above</option>
                <option value={5}>⭐⭐⭐⭐⭐ only</option>
            </select>
        </div>
        </>
    );
}

export default Filter;
