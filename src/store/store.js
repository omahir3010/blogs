import { createStore } from 'vuex'
import axios from 'axios';

const BLOGS_API = 'https://762j5o41sj.execute-api.us-east-1.amazonaws.com/prod/blogs';

export default createStore({
  state: {
    blogsData: [],
    status: 'loading', // loading | ready | error
  },
  mutations: {
    setStatus(state, status) {
      state.status = status;
    },
    commitBlogs(state, data) {
      state.blogsData = data;
      state.status = 'ready';
    },
  },
  actions: {
    getBlogsData({ commit }) {
      commit('setStatus', 'loading');
      axios.get(BLOGS_API)
        .then((response) => commit('commitBlogs', response.data['data'] || []))
        .catch((error) => {
          console.error(error);
          commit('setStatus', 'error');
        });
    },
  },
})
