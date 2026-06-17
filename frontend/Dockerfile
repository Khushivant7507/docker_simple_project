# FROM node:16-alpine

# WORKDIR /app

# RUN npm install

# ADD  . .

# ENV BACKEND_URL=http://0.0.0.0:4000/alpine3

# ENTRYPOINT [ "npm" ]

# CMD [ "start" ]

FROM node:16-alpine

ADD . .

ENV BACKEND_URL=http://0.0.0.0:8000

WORKDIR /app

RUN npm install

ENTRYPOINT [ "npm" ]

CMD [ "start" ]