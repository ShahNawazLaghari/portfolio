const Timeline = ({ start, end, step = 1 }) => {
  const years = [];
  for (let y = start; y <= end; y += step) {
    years.push(y);
  }

  return (
    <div className="timeline-container">
      <div className="timeline-line" />

      <div className="timeline-ticks">
        {years.map((year) => (
          <div key={year} className="tick">
            {(year - start) % 8 === 0 && (
              <div className="year-marker">{year}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline