import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/login/LoginView.vue'
import CourseView from '../views/course/CourseView.vue'
import StudentView from '../views/student/StudentView.vue'
import GradeView from '../views/grade/GradeView.vue'
import LaboratoryView from '../views/laboratory/LaboratoryView.vue'
import MainView from '../views/main/MainView.vue'
import MenuView from '../views/menu/MenuView.vue'
import ScoreView from '../views/score/ScoreView.vue'
import UserView from '../views/user/UserView.vue'
import TestView from '../views/test/TestView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
      meta: {
        name: '登录页',
      },
    },
    {
      path: '/home',
      name: 'Home',
      component: HomeView,
      meta: {
        name: '主页面',
      },
      children: [
        {
          path: '/main',
          name: 'main',
          component: MainView,
          meta: {
            name: '首页',
          },
        },
        {
          path: '/course',
          name: 'course',
          component: CourseView,
          meta: {
            name: '科目管理',
          },
        },
        {
          path: '/user',
          name: 'user',
          component: UserView,
          meta: {
            name: '用户管理',
          },
        },
        {
          path: '/student',
          name: 'student',
          component: StudentView,
          meta: {
            name: '学生管理',
          },
        },
        {
          path: '/grade',
          name: 'grade',
          component: GradeView,
          meta: {
            name: '年级管理',
          },
        },
        {
          path: '/laboratory',
          name: 'laboratory',
          component: LaboratoryView,
          meta: {
            name: '实验室管理',
          },
        },
        {
          path: '/score',
          name: 'score',
          component: ScoreView,
          meta: {
            name: '成绩管理',
          },
        },
        {
          path: '/menu',
          name: 'menu',
          component: MenuView,
          meta: {
            name: '菜单管理',
          },
        },
        {
          path: '/test',
          name: 'test',
          component: TestView,
          meta: {
            name: '测试',
          },
        },
      ],
    },
  ],
})

export default router
