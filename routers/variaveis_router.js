import express from 'express'; 

const router_variaveis = express()

// modulo de usuário --- dependencias
import calculoCircunferencia from "../exercicios_js/exVariaveis/ex1.js"
import showName from '../exercicios_js/exVariaveis/ex2.js'
// import showPeople from '../exercicios_js/exVariaveis/ex3.js'
// import verifyNumberPair from '../exercicios_js/exOperadores/aritimeticos/ex1.js'
// import notaFinal from '../exercicios_js/exOperadores/aritimeticos/ex2.js'

// A
router_variaveis.get('/calccircuferencia', (req,res)=>{
    const piValue = 3.141591;
    res.json({"Circunferência":calculoCircunferencia(piValue)});
});

// B
router_variaveis.get('/printarnome', (req,res)=>{
    res.json({"Nome":showName()})
});

// A + B
export {router_variaveis}