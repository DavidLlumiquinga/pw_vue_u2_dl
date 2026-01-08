<template>
  <div class="pokemon-container">
    <img
      class="pokemon-img"
      :src= "srcImagen"
      alt="No se puede renderizar"
    />
  </div>
</template>
<script>
    export default {
        props:{
            pokemonId:{
                type:Number,
                required:true,
                
            }
        },
        computed: {
            srcImagen(){
                return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${this.pokemonId}.svg`
            }
        }
    }
</script>
<style scoped>
.pokemon-container {
  height: 200px;
  position: relative;
}

.pokemon-img {
  height: 120px;
  width: auto;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
</style>
