import project from "../assets/project1.png"
import project2 from "../assets/project2.png"
import project3 from "../assets/project3.png"
import { Link, Element } from 'react-scroll';


function Projects() {
    return (
        <>
            <Element name="projects">
                <div id="project">
                    <h1>Projects</h1>
                    <div className="cards">
                        {/* Project 1 */}
                        <div className="card">
                            <img src={project} alt="" width={360} height={180} />
                            <div className="cardContent">
                                <h3>Task Manager</h3>
                                <p>A Simple Task Manager in HTML / CSS and JS</p>
                                <p>You can add, edit, delete or save your tasks</p>
                                <div className="lang">
                                    <div className="language">HTML</div>
                                    <div className="language">CSS</div>
                                    <div className="language">Javascript</div>
                                </div>
                                <hr className="horizontalRule" />
                                <div className="cardBtn">
                                    <a href="https://shahnawazlaghari.github.io/TaskManager/" className="link">Link</a>
                                </div>
                            </div>
                        </div>
                        {/* Project 2 */}
                        <div className="card card2">
                            <img src={project2} alt="" width={360} height={180} />
                            <div className="cardContent">
                                <h3>StopWatch</h3>
                                <p>A Simple Stop Watch of 1 Hour in HTML / CSS and JS</p>
                                <div className="lang">
                                    <div className="language">HTML</div>
                                    <div className="language">CSS</div>
                                    <div className="language">Javascript</div>
                                </div>
                                <hr className="horizontalRule" />
                                <div className="cardBtn">
                                    <a href="https://shahnawazlaghari.github.io/StopWatch/" className="link">Link</a>
                                </div>
                            </div>
                        </div>
                        {/* Project 3 */}
                        <div className="card">
                            <img src={project3} alt="" width={360} height={180} />
                            <div className="cardContent">
                                <h3>Calculator</h3>
                                <p>A Simple Calculator in HTML / CSS and JS</p>
                                <p>Performs 4 Basic Arithmetic Operations</p>
                                <div className="lang">
                                    <div className="language">HTML</div>
                                    <div className="language">CSS</div>
                                    <div className="language">Javascript</div>
                                </div>
                                <hr className="horizontalRule" />
                                <div className="cardBtn">
                                    <a href="https://shahnawazlaghari.github.io/SimpleCalculator/" className="link">Link</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Element>
        </>
    )
}

export default Projects