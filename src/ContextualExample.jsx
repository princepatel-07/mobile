import ProgressBar from 'react-bootstrap/ProgressBar';

function ContextualExample() {
  return (
    <div style={{paddingLeft:100}}>
        <br />
        <br />
        
      VIVO<ProgressBar variant="success" now={40}  />
      <br />
      OPPO<ProgressBar variant="info" now={20} />
      <br />
      SAMSUNG <ProgressBar variant="warning" now={60} />
      <br />
      IPHONE
      <ProgressBar variant="danger" now={80} />
      <br />
      <br />

    </div>
  );
}

export default ContextualExample;