# 1. Small official nginx image
FROM nginx:alpine

# 2. Where nginx finds the backend. Override at run time: -e BACKEND_URL=http://<host>:3000
ENV BACKEND_URL=http://backend:3000

# 3. nginx fills in ${BACKEND_URL} from templates/ when the container starts
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# 4. Static frontend files
COPY index.html main.js style.css /usr/share/nginx/html/

# 5. Port nginx listens on
EXPOSE 80

# The base image's default CMD starts nginx
