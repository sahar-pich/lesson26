import { useSearchParams, NavLink } from 'react-router-dom';

const Search = () => {
    const [searchParams, setSearchParams] = useSearchParams();



    return (
        <>
            <NavLink to="/">Home Page</NavLink>
            <h1>Search</h1>
            <h2>{searchParams}</h2>
            <h2>{searchParams.get('g')}</h2>
            <input type="text" value={searchParams.get('g')?.toString()} onChange={event => setSearchParams({ g: event.target.value })} />
        </>
    )
}

export default Search;