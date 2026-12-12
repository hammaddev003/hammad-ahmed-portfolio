FROM nginx:alpine

# Copy the static portfolio website into Nginx's public web directory.
COPY . /usr/share/nginx/html

# Nginx listens on port 80 inside the container.
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
