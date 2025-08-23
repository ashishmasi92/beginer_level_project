import React from 'react'

const MovieList = ({ movies,setList ,list}) => {


    return (
        <div className='flex gap-10'>
            {movies.length > 0 && movies.map((v, i) => {

                return <div onClick={()=>{
                    setList([...list,v])
                }} className='mt-20 relative duration-500 ease-in-outout hover:scale-75'>
                    <img key={i} src={v.Poster} className='h-80 w-full' />
                    <div className='absolute flex items-end w-full h-10 hover:bg-amber-300 hover:opacity-20 opacity-0 text-center pt-3' >
                        add to favourite
                    </div>

                </div>


            })}

        </div>
    )
}

export default MovieList



