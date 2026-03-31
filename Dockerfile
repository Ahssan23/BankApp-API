FROM ubuntu:latest

# avoid prompts
ENV DEBIAN_FRONTEND=noninteractive

# install dependencies
RUN apt update && apt install -y \
    curl \
    git \
    nano

# install node
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt install -y nodejs

# set working dir
WORKDIR /app

# copy project
COPY . .

# install dependencies
RUN npm install

# expose port
EXPOSE 3000

# run app
CMD ["npm", "run", "start:dev"]