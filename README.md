# Universal Resolver Driver: did:nda

This is a [Universal Resolver](https://github.com/decentralized-identity/universal-resolver/) driver for **did:nda** identifiers. The driver resolves did:nda identifiers by making HTTP API calls to the NDA DID resolution service.

## Specifications

* [Decentralized Identifiers](https://w3c.github.io/did-core/)

## Example DIDs

```text
did:nda:testnet:0x86977f96a4f0973819d204541b1d9d48424302d9
```

## Environment Configuration

The driver requires the `NDA_API_URL` environment variable to be set. Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` and set your API URL:

```env
NDA_API_URL=https://example.com/api/v1/did
# Example full URL: https://example.com/api/v1/did/did:nda:testnet:0x86977f96a4f0973819d204541b1d9d48424302d9
```

## Build and Run (NodeJS - Local Development)

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start the server:
```bash
npm start
```

The server will start on port 8080. You can test it with:

```bash
curl -X GET http://localhost:8080/1.0/identifiers/did:nda:testnet:0x86977f96a4f0973819d204541b1d9d48424302d9
```

## Build and Run (Docker)

### Build and Run Locally

```bash
docker build -t driver-did-nda .
docker run -p 8080:8080 -e NDA_API_URL=https://example.com/api/v1/did driver-did-nda
```

Or use a `.env` file:

```bash
docker run -p 8080:8080 --env-file .env driver-did-nda
```

Test the container:

```bash
curl -X GET http://localhost:8080/1.0/identifiers/did:nda:testnet:0x86977f96a4f0973819d204541b1d9d48424302d9
```

### Push to Docker Hub

1. **Login to Docker Hub:**
```bash
docker login
```

2. **Tag your image** (replace `yourusername` with your Docker Hub username):
```bash
docker tag driver-did-nda yourusername/driver-did-nda:latest
# Optionally tag with a version:
docker tag driver-did-nda yourusername/driver-did-nda:v1.0.0
```

3. **Push the image:**
```bash
docker push yourusername/driver-did-nda:latest
docker push yourusername/driver-did-nda:v1.0.0
```

4. **Run from Docker Hub:**
```bash
docker run -p 8080:8080 -e NDA_API_URL=https://example.com/api/v1/did yourusername/driver-did-nda:latest
```

## API Endpoint

The driver calls the following API endpoint to resolve DIDs:

```text
{NDA_API_URL}/{full_did_identifier}
```

Where:

* `NDA_API_URL` is configured via the `NDA_API_URL` environment variable (default: `https://example.com/api/v1/did`)
* `{full_did_identifier}` is the complete DID identifier (e.g., `did:nda:testnet:0x86977f96a4f0973819d204541b1d9d48424302d9`)

The full URL format is: `https://example.com/api/v1/did/{full_did_identifier}`
