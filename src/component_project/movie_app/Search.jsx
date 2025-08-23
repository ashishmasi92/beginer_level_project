import React from 'react'

const Search = ({ search, setSearch, setFlag }) => {
    return (
        <div>
            <div>
                <nav className='flex justify-between items-center'>
                    <h1>MOVIES</h1>
                    <input type='text' className='border border-white bg-white text-black' onChange={(e) => {
                        setSearch(e.target.value)
                        setFlag(false)
                    }} value={search}
                        placeholder='search movies...'
                    />
                    <button onClick={() => {
                        setFlag(true)
                    }} >click</button>
                </nav>
            </div>


        </div>
    )
}

export default Search
