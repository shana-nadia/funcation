import { Link } from 'react-router';
import heroImage from '../assets/react.svg';
import './Header.css';

export function Header() {
    return (
        <div className="header">
            <Link to="/">FunCation</Link>
            <div className="user-information">
                <img className="profile-picture" src={heroImage} />
                <span className="username">Mickey Mouse</span>
            </div>
        </div>
    );
};