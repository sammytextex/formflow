
# Use the official lightweight Nginx image
FROM nginx:alpine

# Remove the default Nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy FormFlow frontend files into Nginx
COPY index.html /usr/share/nginx/html/

COPY css/ /usr/share/nginx/html/css/

COPY js/ /usr/share/nginx/html/js/

# Copy our custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80
