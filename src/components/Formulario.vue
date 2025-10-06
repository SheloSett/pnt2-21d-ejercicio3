<template>
    

        <section class="card">
                <div class="card-header">
                    <h3>Componente Formulario</h3>
                </div>

                
                <div class="card-body">
                    <form novalidate @submit.prevent="enviar(e)">
                        <!-- campo nombre -->
                        <div class="form-group">
                            <label for="nombre">Nombre:</label>
                            <input type="text" id="nombre" class="form-control" placeholder="Ingrese su nombre" v-model.trim="formData.nombre" @input="formDirty.nombre = true">   
                            
                            <div v-if="errorNombre.mostrar" class="alert alert-danger my-1">
                                {{ errorNombre.mensaje }}
                            </div>
                        </div>
                        
                        <!-- campo Edad -->
                        <div class="form-group">
                            <label for="edad">Edad:</label>
                            <input type="number" id="edad" class="form-control" placeholder="Ingrese su edad" v-model.number="formData.edad" @input="formDirty.edad = true">
                            <div v-if="errorEdad.mostrar" class="alert alert-danger my-1">
                                {{ errorEdad.mensaje }}
                            </div>   
                        </div>

                        <!-- campo Email -->
                        <div class="form-group">
                            <label for="email">email:</label>
                            <input type="text" id="email" class="form-control" placeholder="Ingrese su email" v-model.trim="formData.email" @input="formDirty.email = true">
                            <div v-if="errorEmail.mostrar" class="alert alert-danger my-1">
                                {{ errorEmail.mensaje }}
                            </div>   
                        </div>


                            <!-- Boton Enviar -->
                        <button class="btn btn-success my-3" :disabled="botonEnvioDeshabilitado()"  @click="agregarUsuario()">
                            Enviar
                        </button>

                    </form>

                    <div class="table-responsive">
                        
                        <table class="table table-dark">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Edad</th>
                                    <th>Email</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr v-for="(usuario, index) in usuarios" :key="index"> 
                                    <td>{{ usuario.nombre }}</td>
                                    <td>{{ usuario.edad }}</td>
                                    <td>{{ usuario.email}}</td>
                                </tr>
                            </tbody>
                        </table>
                        
                    </div>
                </div>

        </section>

</template>

<script>
export default {
  name: 'Formulario',
  // props: {},
  // emits: [],
  data() {
    return {
      // estado local
      formData: this.getInicialData(),
      formDirty: this.getInicialData(),
      
      usuarios: [],
    };
  },
  computed: {
    // propiedades derivadas
    errorNombre(){
        let mensaje = '';
        if (!this.formData.nombre) mensaje = 'Campo requerido';
        else if (this.formData.nombre.length < 5) mensaje = 'Este campo debe poseer al menos 5 caracteres';
        else if (this.formData.nombre.length > 18) mensaje = 'Este campo debe poseer menos de 18 caracteres';
        
        return {
            mensaje,
            mostrar: mensaje != '' && this.formDirty.nombre,
            ok: mensaje == '',
        }
    },
    errorEmail(){
        let mensaje = '';
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!this.formData.email) mensaje = 'Campo requerido';
        if (!regex.test(this.formData.email)) mensaje = 'El email no es válido';
        
        return {
            mensaje,
            mostrar: mensaje != '' && this.formDirty.email,
            ok: mensaje == '',
        }
    },
    errorEdad(){
        let mensaje = '';
        if (this.formData.edad < 18) mensaje = 'Debe ser mayor de Edad';
        else if (this.formData.edad > 120) mensaje = 'Debe ser menor de 120 años';
        
        return {
            mensaje,
            mostrar: mensaje != '' && this.formDirty.edad,
            ok: mensaje == '',
        }
    },
    
  },
  watch: {
    // observadores
  },
  methods: {
    // métodos del componente
    getInicialData(){
        return {
            nombre: null,
            email: null,
            edad: null,
        }
    },

    enviar(){
        const data = {...this.formData};
        console.log(data)

        this.formData = this.getInicialData()
        this.formDirty = this.getInicialData()
    },
    botonEnvioDeshabilitado(){
        return !this.errorNombre.ok || !this.errorEmail.ok || !this.errorEdad.ok
    },

    agregarUsuario(){
        const usuario = {...this.formData};
        this.usuarios.push(usuario);
        this.formData = this.getInicialData();
        this.formDirty = this.getInicialData();
    }
  },
  // mounted() {},
  // unmounted() {},
  
};
</script>

<style scoped>
.card-header{
    background-color: brown;
    color: white;
}

label{
    text-transform: capitalize;
    margin-top: 10px;
}
</style>