# Stage 1: Build the Vite app
FROM node:20-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json (or yarn.lock) first to leverage Docker caching
COPY package*.json ./

# Install project dependencies
RUN npm install

# Copy all the remaining project files
COPY . .

# Run the build command as defined in your package.json
RUN npm run build

# Stage 2: Serve the app with NGINX
FROM nginx:alpine

# Copy the built app from the builder stage to the NGINX web root
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy the custom NGINX configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 to the host machine
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]