// módulo externo
import express from 'express'; 

// modulo de usuario
import { router_variaveis } from './routers/variaveis_router.js';

const app = express()

// 
app.use(express.Router())

// importar rota
app.use('/', router_variaveis)

const door = 3000


app.listen(door, ()=>{
    console.log(`O servidor está aberto na porta ${door}`)
})