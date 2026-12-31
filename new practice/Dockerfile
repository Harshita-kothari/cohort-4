#stage one

FROM node:24-slim AS build

WORKDIR /app

COPY ./package-lock.json .
COPY ./package.json .

RUN npm install 
RUN npm run build

COPY . .

# CMD ["npm", "run", "dev"]

# Stage two 

FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /app

COPY --from=build /app .

CMD ["/app/dist/server.js"]
