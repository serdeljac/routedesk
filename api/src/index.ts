//Fetch the create app function from app.ts
import { createApp } from './app.js'

//Set default port to 3000 if not specified in the environment variables
const port = Number(process.env.PORT ?? 3000);

//createApp() runs the function from app.js
//listen() starts the server and listens on the specified port [<port number>, <callback function>]
createApp().listen(port, () => {
    //This will be displayed when running the command "npm run dev -w api"
    console.log(`API running on http://localhost:${port}`)
})