import {Link} from 'react-router-dom';


function Header(){
    const styles={
        margin:0
    }
    return(
        <nav className="head">
            <h2>Welcome Back</h2>
            <p>This page is created by Raviram Anbumani</p>
            <Link to="/login"><button style={styles}>Login</button></Link>
        </nav>
    )
}
export default Header