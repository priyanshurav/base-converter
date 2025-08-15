import React from 'react';
import './ResultSection.css';

interface Props {
  result: string;
}

function ResultSection({ result }: Props) {
  return (
    <section className="result-section">
      <h2 className="result-heading">Result:</h2>
      <span className="result" style={{ height: '25px' }}>
        {result}
      </span>
    </section>
  );
}

export default ResultSection;
