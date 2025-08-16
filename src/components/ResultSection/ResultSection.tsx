import { Typography } from '@mui/material';
import './ResultSection.css';

interface Props {
  result: string;
}

function ResultSection({ result }: Props) {
  return (
    <section className="result-section" style={{ overflow: 'auto' }}>
      <Typography variant="h2" className="result-heading">
        Result:
      </Typography>
      <Typography
        variant="body1"
        className="result"
        style={{ maxHeight: '10rem', overflow: 'auto' }}
      >
        {result}
      </Typography>
    </section>
  );
}

export default ResultSection;
