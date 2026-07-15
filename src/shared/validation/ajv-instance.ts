import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({ 
  allErrors: true,
  useDefaults: true,
  removeAdditional: true,
  $data: true
});

addFormats(ajv);

// Custom format for password strength if needed
ajv.addFormat('password', /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/);

export { ajv };
