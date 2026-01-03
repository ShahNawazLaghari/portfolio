const skills = [
    { name: "WEB & UI DESIGN", start: 2019, end: 2025 },
    { name: "C/C++", start: 2020, end: 2025 },
    { name: "Python", start: 2021, end: 2025 },
    { name: "Git/Github", start: 2022, end: 2025 },
    { name: "React JS", start: 2023, end: 2025 },
    { name: "Mongo DB", start: 2023, end: 2025 }
];

const SkillsTimeline = ({ startYear = 2018, endYear = 2026 }) => {
    const totalYears = endYear - startYear;

    return (
        <div className="skills-container">
            {skills.map((skill) => {
                const left =
                    ((skill.start - startYear) / totalYears) * 100;
                const width =
                    ((skill.end - skill.start) / totalYears) * 100;

                return (
                    <div key={skill.name} className="skill-row">
                        <div
                            className="skill-bar"
                            style={{
                                left: `${left}%`,
                                width: `${width}%`
                            }}
                        >
                            {skill.name}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default SkillsTimeline;
