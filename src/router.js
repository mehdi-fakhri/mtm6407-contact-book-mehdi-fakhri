import { createRouter, createWebHashHistory } from 'vue-router'
import ContactList from './views/ContactList.vue'
import ContactDetails from './views/ContactDetails.vue'
import ContactAdd from './views/ContactAdd.vue'
import ContactEdit from './views/ContactEdit.vue'

const routes = [
  { path: '/', component: ContactList },
  { path: '/contact/:id', component: ContactDetails },
  { path: '/add', component: ContactAdd },
  { path: '/edit/:id', component: ContactEdit }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router