import { NavLink } from "react-router-dom";

const AboutPage = () => {
    return (
        <div>
            <h1>About</h1>
            <p>This is app about page</p>
            <NavLink to="/">Hello</NavLink>
        </div>
    );
};

export default AboutPage;