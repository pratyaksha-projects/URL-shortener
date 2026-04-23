# URL Shortener API

Built this to practice Express.js. It shortens URLs and redirects you when you hit the short link.

## Setup

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`

## Usage

**Shorten a URL**
```bash
POST /shorten
{ "url": "https://google.com" }
```

**Response**
```json
{
  "shortCode": "bit.ly",
  "shortUrl": "http://localhost:3000/bit.ly"
}
```

**Redirect**
```
GET /bit.ly  →  takes user to https://google.com
```

## Stack
- Node.js + Express{framework}
- nanoid

> Links reset on server restart since there's no database yet.
