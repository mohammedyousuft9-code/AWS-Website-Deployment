# Containerize a Web Application Using Docker

## Project Description
This project demonstrates how to containerize a web application using Docker.

## Technologies Used
- HTML
- CSS
- JavaScript
- Docker
- Nginx

## Project Files
- index.html – Website structure
- style.css – Website styling
- script.js – Website functionality
- Dockerfile – Docker configuration

## Steps to Run

1. Build the Docker image:

   `docker build -t aws-week1-project .`

2. Run the Docker container:

   `docker run -d -p 8080:80 --name aws-week1-container aws-week1-project`

3. Open the website:

   `http://localhost:8080`

## Result
Successfully deployed the web application inside a Docker container.
