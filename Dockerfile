# Use Node.js file
FROM node:22

# set working directory
WORKDIR /app

#copy packege.json file
COPY package*.json ./

#install depedancies
RUN npm install

#Copy project
COPY . .

#Expose Port
EXPOSE 5000

#cmd run
CMD ["npm","start"]