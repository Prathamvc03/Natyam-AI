const mlService = {
  /**
   * Predict mudra from base64 image string
   * mode: 'remote' or 'mock' or 'tflite'
   */
  async predict(base64Image, options = { mode: 'mock' }) {
    if (options.mode === 'remote') {
      // send to /api/predict
      const res = await fetch('http://localhost:3000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image }),
      });
      return res.json();
    }

    if (options.mode === 'tflite') {
      // Example placeholder for tflite inference
      // You would load model and run inference here via a native module or expo plugin
      return { label: 'Pataka', score: 0.87, meaning: 'Flag; used for…' };
    }

    // Default: mock (quick testing)
    const mock = {
      label: 'Pataka',
      score: 0.78,
      meaning: 'Flag — used to show stopping, denial, etc.',
    };
    return new Promise(resolve => setTimeout(() => resolve(mock), 700));
  }
};

export default mlService;
