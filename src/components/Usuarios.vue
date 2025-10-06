<template>
    <section class="card">
        <div class="card-header">
            <h3>Componente Usuarios</h3>
        </div>
        <div class="card-body">
            <button class="btn btn-primary my-3" @click="obtener">Obtener</button>

            <div v-if="usuarios.length">
                <div class="table-responsive">
                    <table class="table table-dark">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Nombre</th>
                                <th>Numero de telefono</th>
                                <th>Email</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr v-for="(usuario, index) in usuarios" :key="index">
                                <td>{{ index + 1 }}</td>
                                <td>{{ usuario.nombre }}</td>
                                <td>{{ usuario.telefono }}</td>
                                <td>{{ usuario.email }}</td>
                            </tr>    
                        </tbody>
                    </table>
                </div>
            </div>
            <h4 v-else class="alert alert-danger"> No se encontraron Usuarios</h4>        
        </div>
    </section>
</template>

<script>
import ServicioUsuarios from '../servicios/ServicioUsuarios.js';

export default {
    name: 'Usuarios',
    // mounted() {
    //     this.obtener();
    // },
    data() {
        return {
            servicioUsuarios: new ServicioUsuarios(),
            usuarios: [],
        }
    },
    methods: {
        async obtener(){
            const usuarios = await this.servicioUsuarios.getAll();
            this.usuarios = usuarios;
        }
    },
    computed: {
        
    }
}
</script>

<style scoped>
.card-header {
  background-color: black;
  color: white;
}

.table th {
    text-transform: uppercase;
    font-size: 20px;
}
</style>