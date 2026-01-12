const axios = require('axios');

const getSFToken = async () => {
  try {
    const params = new URLSearchParams();
    params.append('grant_type', 'password');
    params.append('client_id', process.env.SF_CLIENT_ID);
    params.append('client_secret', process.env.SF_CLIENT_SECRET);
    params.append('username', process.env.SF_USERNAME);
    params.append('password', process.env.SF_PASSWORD + process.env.SF_SECURITY_TOKEN);

    const response = await axios.post(
      process.env.SF_LOGIN_URL,
      params
    );

    return response.data; // access_token, instance_url
  } catch (error) {
    console.error('Salesforce Auth Error:', error.response?.data || error.message);
    throw error;
  }
};

module.exports = { getSFToken };
