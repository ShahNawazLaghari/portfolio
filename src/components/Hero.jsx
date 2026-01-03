import pfp from '../assets/pfp.jpeg'
import { FaLightbulb, FaMapMarkerAlt } from 'react-icons/fa';
import { LuFileText } from 'react-icons/lu';
import { Link } from 'react-scroll';


function Hero() {
    return (
        <>
            <div className="hero">
                <img src={pfp} className='profile' alt="" />
                <div className="heroContent">
                    <h1 className='type'>Front-End Developer.</h1>
                    <p>Focused on Building Interactive, Responsive and Elegant Designs</p>
                    <div className="location">
                        <FaMapMarkerAlt size={24} color="black" />
                        <p>Based in Hyderabad, Sindh, Pakistan</p>
                    </div>
                    <div className="buttons">
                        <div>
                            <Link id='link' className='project' to='projects' smooth={true} duration={500} offset={-220}>Projects
                                <FaLightbulb style={{ fontSize: "22px"}} />
                            </Link>
                        </div>
                        <div>
                            <a href="https://shahnawazlaghari.github.io/cv/" className='resume'>Resume
                                <LuFileText style={{ fontSize: "24px" }} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero