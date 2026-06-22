import { type Ref, ref } from 'vue'
import Post from '@/interfaces/Post'

class PostService {
  private posts: Ref<Array<Post>>
  private urlPosts: string = 'https://jsonplaceholder.typicode.com/posts'

  constructor() {
    this.posts = ref([])
  }

  getPosts(): Ref<Array<Post>> {
    return this.posts
  }

  // funcion asincrona
  async fetchPosts(): Promise<void> {
    try {
      // realiza la consulta
      const response = await fetch(this.urlPosts)
      // toma los datos json
      const data = await response.json()
      // asigna los datos al array posts
      this.posts.value = await data
    } catch (error) {
      console.log(error)
    }
  }
}

export default PostService
