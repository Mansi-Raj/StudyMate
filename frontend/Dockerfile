# Stage 1: Build the Angular app
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --configuration=production

# Stage 2: Serve with Nginx
FROM nginx:alpine

# 1. Remove the default Nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# 2. Copy our custom Nginx routing configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 3. Copy the compiled Angular files.
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

# 4. Fix permissions so the Nginx user can read the files
RUN chmod -R 755 /usr/share/nginx/html

EXPOSE 80