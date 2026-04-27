<template>
  <header class="app-header" :class="{ 'is-fixed': isScrolled }">
    <div class="container header-container">
      <router-link to="/" class="logo">
        <div class="logo-icon">
          <el-icon :size="32"><School /></el-icon>
        </div>
        <div class="logo-text">
          <h1>留学咨询网</h1>
          <p>专业留学规划服务</p>
        </div>
      </router-link>
      
      <nav class="desktop-nav">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path" 
          class="nav-item"
          :class="{ 'is-active': $route.path === item.path || $route.path.startsWith(item.path + '/') }"
        >
          {{ item.name }}
          <span v-if="item.children" class="nav-arrow">
            <el-icon><ArrowDown /></el-icon>
          </span>
        </router-link>
      </nav>
      
      <div class="header-actions">
        <el-button type="primary" class="consult-btn" @click="goToConsult">
          <el-icon><Phone /></el-icon>
          免费咨询
        </el-button>
        <button class="mobile-menu-btn" @click="toggleMobileMenu">
          <el-icon :size="24"><Menu /></el-icon>
        </button>
      </div>
    </div>
    
    <el-drawer
      v-model="mobileMenuVisible"
      direction="right"
      :size="300"
      class="mobile-drawer"
    >
      <template #header>
        <div class="mobile-menu-header">
          <div class="logo-icon">
            <el-icon :size="24"><School /></el-icon>
          </div>
          <span>留学咨询网</span>
        </div>
      </template>
      
      <div class="mobile-nav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="mobile-nav-item"
          @click="mobileMenuVisible = false"
        >
          {{ item.name }}
        </router-link>
        
        <div class="mobile-actions">
          <el-button type="primary" block @click="goToConsult">
            免费留学咨询
          </el-button>
          <el-button type="text" style="width: 100%; margin-top: 12px; color: #1890ff;">
            <el-icon><Phone /></el-icon>
            咨询热线: 400-888-8888
          </el-button>
        </div>
      </div>
    </el-drawer>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const isScrolled = ref(false)
const mobileMenuVisible = ref(false)

const navItems = [
  { path: '/', name: '首页' },
  { path: '/news', name: '留学资讯' },
  { path: '/schools', name: '院校查询' },
  { path: '/evaluation', name: '申请评估' },
  { path: '/cases', name: '案例展示' },
  { path: '/consult', name: '在线咨询' }
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  mobileMenuVisible.value = !mobileMenuVisible.value
}

const goToConsult = () => {
  router.push('/consult')
  mobileMenuVisible.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.app-header {
  position: relative;
  z-index: 1000;
  background: #fff;
  transition: all 0.3s ease;
}

.app-header.is-fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.logo-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #1890ff 0%, #52c41a 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.logo-text h1 {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.2;
}

.logo-text p {
  font-size: 12px;
  color: #666;
  margin: 4px 0 0;
  line-height: 1;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-item {
  position: relative;
  padding: 8px 16px;
  font-size: 15px;
  color: #333;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-item:hover {
  color: #1890ff;
  background: rgba(24, 144, 255, 0.05);
}

.nav-item.is-active {
  color: #1890ff;
  font-weight: 600;
}

.nav-item.is-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: linear-gradient(90deg, #1890ff, #52c41a);
  border-radius: 2px;
}

.nav-arrow {
  font-size: 12px;
  transition: transform 0.3s ease;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.consult-btn {
  border-radius: 20px;
  padding: 10px 24px;
  background: linear-gradient(135deg, #1890ff 0%, #40a9ff 100%);
  border: none;
  font-weight: 500;
}

.consult-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.4);
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
  padding: 8px;
}

.mobile-nav {
  padding: 16px;
}

.mobile-nav-item {
  display: block;
  padding: 16px 0;
  font-size: 16px;
  color: #333;
  text-decoration: none;
  border-bottom: 1px solid #f0f0f0;
  transition: color 0.3s ease;
}

.mobile-nav-item:hover {
  color: #1890ff;
}

.mobile-nav-item:last-child {
  border-bottom: none;
}

.mobile-actions {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
}

.mobile-menu-header {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
}

@media (max-width: 1024px) {
  .desktop-nav {
    gap: 4px;
  }
  
  .nav-item {
    padding: 8px 12px;
    font-size: 14px;
  }
}

@media (max-width: 768px) {
  .header-container {
    height: 64px;
  }
  
  .logo-text h1 {
    font-size: 16px;
  }
  
  .logo-text p {
    display: none;
  }
  
  .logo-icon {
    width: 40px;
    height: 40px;
  }
  
  .desktop-nav {
    display: none;
  }
  
  .consult-btn {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
}
</style>
