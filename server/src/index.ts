import "dotenv/config";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import cors from "cors";


const registerReq = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  
  res.on("finish", () =>{
    console.log(`${req.method} ${req.url}`)
  })

  next()

}

const app = express();

const frontendURL: string | undefined = process.env.FRONTEND_URL;

const geminiKey: string | undefined = process.env.GEMINI_API_KEY;

if(!geminiKey){
  throw new Error("API key not found")
}

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());


type Canciones = {
  canciones?: unknown
}

type ResumenRes = {
  resumen: string
}

type ErrorRes ={
  error: string
}

app.use(registerReq)

/*app.get(
  "/producto/:id",
  (req, res) => {
    const id = req.params.id;

    res.json({
      mensaje: `Pediste el producto ${id}`,
    });
  }
);

app.get(
  "/rectangulo",
  (req, res)=> {
    const ancho = req.query.ancho;
    const alto = req.query.alto;

    res.json({
      mensaje: {ancho, alto}
    })
  }
)

app.get(
  "/suma",
  (req, res) =>{
    const resultado = Number(req.query.a) + Number(req.query.b);

    res.json({
      resultado
    })
  }
)

app.get("/hola", (req, res) => {
  res.json({ mensaje: "hola" });
});*/


app.post<{}, ResumenRes | ErrorRes, Canciones>(
  "/resumen",
  (req, res) => {
    const canciones = req.body?.canciones;

    if (!(Array.isArray(canciones)) || canciones.length === 0){
        res.status(400).json({
          error: "falta array de canciones"
        })
        return;
    }


    res.json({
      resumen: `Recibí ${canciones.length} canciones`
    });
  }
);







app.listen(
  3001,
  () => {
    console.log("Servidor en 3001");
  }
);