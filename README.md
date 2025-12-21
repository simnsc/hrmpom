# Pomodoro

Live demo: https://pomodoro.simonschafheutle.de

## Build and run with docker

Either you can build the image locally and run it with docker:

```bash
docker build -t pomodoro .
docker run --rm -it --name pomodoro -p 3001:3001 -e PORT=3001 pomodoro
```
Browser: `http://localhost:3001`


## Development server

Or you can run the application locally via development server.

```bash
npm run start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`.

## Running unit tests

To execute unit tests with the Vitest test runner, use the following command:

```bash
npm run test
```
