'use strict';

const axios = require('axios');

/**
 * Resolve a DID or other identifier.
 *
 * identifier String A DID or other identifier to be resolved.
 * accept String The requested MIME type of the DID document or DID resolution result. (optional)
 * returns Object
 **/
exports.resolve = function(identifier, accept) {
    return new Promise(async function(resolve, reject) {
        try {
            console.log('resolving ' + identifier);
            
            // Validate that the identifier is a did:nda identifier
            if (!identifier.startsWith('did:nda:')) {
                reject({
                    status: 400,
                    message: 'Invalid DID identifier. Expected did:nda format.'
                });
                return;
            }

            // Construct the API endpoint URL
            const apiBaseUrl = process.env.NDA_API_URL;
            const apiUrl = `${apiBaseUrl}/${identifier}`;
            console.log('calling API: ' + apiUrl);

            // Make HTTP request to the NDA DID API
            const response = await axios.get(apiUrl, {
                headers: {
                    'Accept': accept || 'application/json'
                },
                timeout: 10000 // 10 second timeout
            });

            // Check if response contains a DID document
            if (response.data) {
                console.log('DID document retrieved successfully');
                resolve(response.data);
            } else {
                reject({
                    status: 404,
                    message: 'DID document not found'
                });
            }
        } catch (error) {
            console.error('Error resolving DID:', error.message);

            // Handle different types of errors
            if (error.response) {
                // API responded with error status
                reject({
                    status: error.response.status,
                    message: error.response.data?.message || error.response.statusText || 'Failed to resolve DID'
                });
            } else if (error.request) {
                // Request was made but no response received
                reject({
                    status: 503,
                    message: 'Service unavailable: Could not reach DID resolution service'
                });
            } else {
                // Error setting up the request
                reject({
                    status: 500,
                    message: error.message || 'Internal server error'
                });
            }
        }
    });
}

