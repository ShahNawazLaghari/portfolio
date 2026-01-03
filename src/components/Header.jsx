import '../index.css'
import { Link, Element } from 'react-scroll';
import { useState } from "react";

function Header() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <Element name='home'>
                <header>
                    <nav>
                        <h2 className='logo'>Shahnawaz Ahmed</h2>

                        {/* Hamburger icon */}
                        <div
                            className={`hamburger ${isOpen ? "open" : ""}`}
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <ul className={`nav-links ${isOpen ? "active" : "   "}`}>
                            <li>
                                <Link id='link' to="home" smooth={true} duration={500} offset={-290}>Home</Link>
                            </li>
                            <li>
                                <Link id='link' to="skills" smooth={true} duration={500} offset={-160}>Skills</Link>
                            </li>
                            <li>
                                <Link id='link' to="projects" smooth={true} duration={500} offset={-160}>Projects</Link>
                            </li>
                            <li>
                                <Link id='link' to="about" smooth={true} duration={500} offset={-160}>About</Link>
                            </li>
                            <li>
                                <Link id='link' to="contact" smooth={true} duration={500} offset={-160}>Contact</Link>
                            </li>
                        </ul>
                            <a href="https://github.com/ShahNawazLaghari" className='git'>Github</a>
                    </nav>
                </header>
            </Element>
        </>
    )
}

export default Header