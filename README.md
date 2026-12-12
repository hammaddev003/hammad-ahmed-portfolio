# Hammad Ahmed — Personal Portfolio

A responsive personal portfolio website for Hammad Ahmed, a 5th-semester Bachelor of Computer Science student at Muhammad Ali Jinnah University. Built with HTML, CSS, and JavaScript.

## Project structure

- `index.html` — page structure and content
- `style.css` — responsive styling and layout
- `script.js` — mobile navigation and dynamic footer year
- `Dockerfile` — runs the static website using Nginx

## Run locally

Open `index.html` in a browser, or start a local web server.

## Run with Docker

Build the image:

```bash
docker build -t hammad-portfolio .
```

Run the container:

```bash
docker run -d -p 8080:80 --name hammad-portfolio-container hammad-portfolio
```

Open:

```text
http://localhost:8080
```

Stop and remove the container:

```bash
docker stop hammad-portfolio-container
docker rm hammad-portfolio-container
```

## Publish with GitHub Pages

1. Push the project to a GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait for deployment and open the published URL.

## Before submitting

Personalize the education section with your institution and study dates. Replace the skill prompts with skills you have actually learned, and replace the project placeholders with your real projects. Add only accurate achievements and certifications.

## Academic projects

- Student Project Allocation System — DBMS / SQL
- Sports Arena Website — C++, HTML, CSS, and JavaScript
- Human Detection App — ICT; tested with the laptop camera and developed using Visual Studio Code
- Automata Vending Machine — Digital Logic Design Lab / Multisim
- Library Management System — Software Engineering / SQL

## Contact

- Email: hammad003ahmed@gmail.com
- LinkedIn: https://www.linkedin.com/in/hammad-ahmed-148aa9373/


## Project screenshot

The Automata Vending Machine project preview is stored at `assets/automata-vending-machine.webp`.


## Project previews

The `assets/` folder contains custom illustrative previews for the Student Project Allocation System, Sports Arena Website, Human Detection App, and Library Management System. The Automata Vending Machine card uses the actual Multisim screenshot supplied for the project.
