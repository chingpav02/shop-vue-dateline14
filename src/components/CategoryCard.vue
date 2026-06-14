<template>
  <router-link :to="`/products/${category.slug}`">
    
    <div class="category-card">

      <img
        :src="category.image"
        :alt="category.name"
      />

      <h3>
        {{ category.name }}
      </h3>

    </div>

  </router-link>
</template>

<script setup>
defineProps({
  category: Object
})
</script>

<style scoped>
.category-card{
  border:1px solid #ddd;
  border-radius:12px;
  overflow:hidden;
  cursor:pointer;
  transition:0.3s;
  background-color: red;
  height: 1000px;
}

.category-card:hover{
  transform:translateY(-5px);
}

.category-card img{
  width:100%;
  height:220px;
  object-fit:cover;
}

.category-card h3{
  text-align:center;
  padding:10px;
}

</style>