<template>
  <div class="container-fluid contenerdor ">
    <div class="card h-100 w-100 rounded-0">
      <div class="card-header">
        <header>
          <h2>Tarea 3 De Pnt2 -- 2.1A -- Shelomo Uziel Seton</h2>
        </header>
      </div>

      <div class="card-body"> 
        <main>
          <Navbar />


          <RouterView />

        </main>
      </div>
    </div>


  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';

  export default {
    name: 'app',
    components: {
      Navbar,
    }
  }
  
</script>

<style scoped>
.contenerdor {
  height: 100vh;
  width: 80vw;
  margin: 0;
  align-items: center;
  align-content: center;
}
</style>
