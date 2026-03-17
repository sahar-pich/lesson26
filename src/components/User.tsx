import { useParams, NavLink } from 'react-router-dom';


const User = () => {
    const { id } = useParams();

    return (
        <>
            <NavLink to="/">Home Page</NavLink>
            <h1>User id: {id}</h1>
            <h3>Change the url params to see different results</h3>
        </>
    )
}

export default User;