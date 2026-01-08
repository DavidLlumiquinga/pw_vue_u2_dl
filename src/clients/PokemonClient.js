import axios from "axios";

const consumirAPI = async () => {
    const respuesta = axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`).then(r => r.data);
    console.log(respuesta);
    return respuesta;
}


function obtenerAletorio(min, max){
    return Math.floor(Math.random()*(max-min+1)+min);
}





