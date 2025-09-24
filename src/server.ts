import * as http from "http";
import {getFilterEpisodes, getListEpsodes} from "./controllers/podcasts-controller";

const server = http.createServer(async(req: http.IncomingMessage, res: http.ServerResponse)=>
{


    //querystring

    const [baseUrl, queryString] = req.url?.split("?") ?? ["",""];




    //listar podcast
    if(req.method === "GET"&& baseUrl ==="/api/list"){

       await getListEpsodes(req, res);
    }

    if(req.method==="GET" && baseUrl ==="/api/episode"){
        await getFilterEpisodes(req, res);
    }

});


const port = process.env.PORT;

server.listen(port,() =>{

    console.log(`Servidor iniciado na porta ${port}`);
})