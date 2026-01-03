import { Link, Element } from 'react-scroll';
import { FaGithub, FaDiscord } from 'react-icons/fa';

function Contact() {
    return (
        <Element name='contact'>
            <div className="contact">
                <h1>Contact</h1>
                <p>Want to Know More About Me</p>
                <p>Or Want to Get in Contact With Me</p>
                <div className="info">
                    <a href="https://discord.com/users/1219684263419445320/discord.com">
                        <FaDiscord style={{ fontSize: "38px", color: "black" }} />
                    </a>
                    <p className='email'>laghariahmed17@gmail.com</p>
                    <a href="https://github.com/ShahNawazLaghari">
                        <FaGithub style={{ fontSize: "38px", color: "black" }} />
                    </a>
                </div>
            </div>
        </Element>
    )
}

export default Contact

