import { NavLink } from 'react-router-dom';

const Home = () => {

    return (
        <>
            <NavLink to="/about">About Page</NavLink>
            <h1>Home Page</h1>


            <NavLink to="/user/546" style={{ "marginRight": "1rem" }}>Users</NavLink>
            <NavLink to="/login" style={{ "marginRight": "1rem" }}>Login</NavLink>
            <NavLink to="/search/?g=Type in Query Params to change text">Search</NavLink>
        </>
    )
}

export default Home;