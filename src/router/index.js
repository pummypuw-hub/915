import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import News from '../views/News.vue'
import NewsDetail from '../views/NewsDetail.vue'
import Schools from '../views/Schools.vue'
import SchoolDetail from '../views/SchoolDetail.vue'
import Evaluation from '../views/Evaluation.vue'
import Cases from '../views/Cases.vue'
import CaseDetail from '../views/CaseDetail.vue'
import Consult from '../views/Consult.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '首页 - 留学咨询网' }
  },
  {
    path: '/news',
    name: 'News',
    component: News,
    meta: { title: '留学资讯 - 留学咨询网' }
  },
  {
    path: '/news/:id',
    name: 'NewsDetail',
    component: NewsDetail,
    meta: { title: '资讯详情 - 留学咨询网' }
  },
  {
    path: '/schools',
    name: 'Schools',
    component: Schools,
    meta: { title: '院校查询 - 留学咨询网' }
  },
  {
    path: '/schools/:id',
    name: 'SchoolDetail',
    component: SchoolDetail,
    meta: { title: '院校详情 - 留学咨询网' }
  },
  {
    path: '/evaluation',
    name: 'Evaluation',
    component: Evaluation,
    meta: { title: '申请评估 - 留学咨询网' }
  },
  {
    path: '/cases',
    name: 'Cases',
    component: Cases,
    meta: { title: '案例展示 - 留学咨询网' }
  },
  {
    path: '/cases/:id',
    name: 'CaseDetail',
    component: CaseDetail,
    meta: { title: '案例详情 - 留学咨询网' }
  },
  {
    path: '/consult',
    name: 'Consult',
    component: Consult,
    meta: { title: '在线咨询 - 留学咨询网' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '留学咨询网'
  next()
})

export default router
