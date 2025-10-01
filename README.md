# Meme Gallery API

A minimal Express API using ES modules with two endpoints:
- GET /memes
- POST /memes

## Prerequisites
- Node.js 18+ recommended

## Install and run
```bash path=null start=null
npm install
npm start
```
Server will start at http://localhost:3000

## Test with curl
- GET all memes
```bash path=null start=null
curl -s http://localhost:3000/memes | jq .
```
- Create a meme
```bash path=null start=null
curl -s -X POST http://localhost:3000/memes \
  -H 'Content-Type: application/json' \
  -d '{
    "title": "Coding Cat",
    "url": "https://i.imgur.com/codingcat.jpg"
  }' | jq .
```

If you don’t have jq, omit the pipe to jq.

## Postman
Import the collection at:
```
postman/meme-gallery-api.postman_collection.json
```

## Notes
- Uses ES modules ("type": "module")
- Uses async/await and destructuring in the POST handler
- Simple validation rejects empty title/url
- Basic malformed JSON handler returns 400
