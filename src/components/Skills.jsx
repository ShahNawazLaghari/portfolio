import { Link, Element } from 'react-scroll';
import Timeline from './Timeline';
import SkillsTimeline from './SkillTimeline';

function Skills() {
    return (
        <Element name='skills'>
                <h1 className="skill">Skills</h1>
                <div className="skillz">
                    <Timeline start={2018} end={2026} />
                    <SkillsTimeline startYear={2018} endYear={2026} />
                </div>
        </Element>

    )
}

export default Skills