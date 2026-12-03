//Get Zod schema for environment variables from config.ts
import { env } from './config.js'

//Fetch the create app function from app.ts
import { createApp } from './app.js'




//Set default port to 3000 if not specified in the environment variables
//Fetches the port number, while also validating it
const port = env.PORT;


//createApp() runs the function from app.js
//listen() starts the server and listens on the specified port [<port number>, <callback function>]
createApp().listen(port, () => {
    //This will be displayed when running the command "npm run dev -w api"
    console.log(`API running on http://localhost:${port}`)
})

