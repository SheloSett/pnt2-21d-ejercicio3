import { createRouter, createWebHistory } from "vue-router"


import Formulario from "./components/Formulario.vue"
import Usuarios from "./components/Usuarios.vue";







const routes = [
    /* ----- definición de la ruta raíz ---- */
    /* { path: '/', component: Binding  }, */
    { path: '/', redirect: '/formulario'  },
    
    /* ---- definición de las rutas activas ---- */
    { path: '/formulario', component: Formulario  },
    { path: '/usuarios', component: Usuarios  },


    /* ------ definición del comportamiento del rutear para rutas no existentes ----- */
    { path: '/:pathmatch(.*)*', redirect: '/formulario' }
]

const router = createRouter({
    history: createWebHistory(),
    routes // es igual a -> routes: routes
})

export default router