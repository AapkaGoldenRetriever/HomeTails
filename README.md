# HomeTails

A pet adoption website to browse, save, and adopt pets.

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Setup

```bash
cd backend
npm install
npm run dev
```

API runs at `http://localhost:3000`

## Pages

- `/` - Home page
- `/pets` - Browse all pets
- `/pet-details/:id` - Pet details
- `/stories` - Adoption success stories
- `/advice` - Pet care advice
- `/about` - About the team
- `/contact` - Contact us
- `/favorites` - Saved pets
- `/register` - Register to adopt

## API Endpoints

- `GET /api/pets` - List all pets
- `GET /api/pets/:id` - Get pet by ID
- `POST /api/favorites` - Add pet to favorites
- `GET /api/favorites` - Get favorites
- `DELETE /api/favorites/:id` - Remove from favorites
- `POST /api/adopt` - Submit adoption application
