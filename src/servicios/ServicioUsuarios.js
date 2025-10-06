import axios from 'axios'

class ServicioUsuarios {
    #url;

    constructor () {
        this.#url = 'https://68db297d23ebc87faa3221d3.mockapi.io/Api/usuarios';
    }

    getAll = async() => {

        try {
            const {data}  = await axios.get(this.#url);
            console.log(data)
            return data
        } catch (error) {
            console.log(error)
            return error;
        }
    }
};

export default ServicioUsuarios;

