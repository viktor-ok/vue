<template>
  <div class="container">
    <h1>Post list</h1>
    <table>
      <thead>
        <tr>
          <th>id</th>
          <th>title</th>
          <th>description</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="post in posts" :key="post.id">
          <td>{{ post.id }}</td>
          <td>{{ post.title }}</td>
          <td>{{ post.body }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import PostService from '@/services/PostService';

const service = new PostService();
const posts = service.getPosts();

onMounted(async () => {
  await service.fetchPosts();
});
</script>

<style scoped>
.container {
  width: 80%;
  height: 100%;
  margin: 0 auto;
}
</style>
