<template>
  <div class="news-detail-page">
    <el-backtop :right="40" :bottom="40">
      <div class="backtop-btn">
        <el-icon :size="20"><ArrowUp /></el-icon>
      </div>
    </el-backtop>
    
    <div class="breadcrumb-section">
      <div class="container">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>
            <router-link to="/">首页</router-link>
          </el-breadcrumb-item>
          <el-breadcrumb-item>
            <router-link to="/news">留学资讯</router-link>
          </el-breadcrumb-item>
          <el-breadcrumb-item>{{ news?.title || '资讯详情' }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    
    <div class="container">
      <div class="detail-wrapper">
        <div class="detail-main">
          <div class="article-header" v-if="news">
            <h1 class="article-title">{{ news.title }}</h1>
            <div class="article-meta">
              <span class="meta-item">
                <el-icon><Calendar /></el-icon>
                {{ news.date }}
              </span>
              <span class="meta-item">
                <el-icon><View /></el-icon>
                {{ news.views }} 阅读
              </span>
              <span class="meta-item">
                <el-icon><Collection /></el-icon>
                {{ news.category }}
              </span>
            </div>
            <div class="article-tags">
              <span class="tag" v-for="tag in news.tags" :key="tag">
                {{ tag }}
              </span>
            </div>
          </div>
          
          <div class="article-content" v-if="news">
            <div class="article-image">
              <img :src="news.image" :alt="news.title" />
            </div>
            
            <div class="article-body">
              <p v-for="(paragraph, index) in formattedContent" :key="index">
                {{ paragraph }}
              </p>
            </div>
          </div>
          
          <div class="article-actions">
            <div class="action-left">
              <span>分享到：</span>
              <el-button type="text" class="share-btn">
                <el-icon :size="20"><ChatDotRound /></el-icon>
                微信
              </el-button>
              <el-button type="text" class="share-btn">
                <el-icon :size="20"><Picture /></el-icon>
                朋友圈
              </el-button>
              <el-button type="text" class="share-btn">
                <el-icon :size="20"><Share /></el-icon>
                微博
              </el-button>
            </div>
            <div class="action-right">
              <el-button type="primary" plain @click="handleCollect">
                <el-icon><Star /></el-icon>
                收藏
              </el-button>
            </div>
          </div>
          
          <div class="related-section">
            <h3 class="section-title">相关资讯</h3>
            <div class="related-list">
              <div 
                v-for="item in relatedNews" 
                :key="item.id" 
                class="related-item"
                @click="goToDetail(item.id)"
              >
                <div class="related-image">
                  <img :src="item.image" :alt="item.title" />
                </div>
                <div class="related-info">
                  <h4 class="related-title">{{ item.title }}</h4>
                  <div class="related-meta">
                    <span>{{ item.date }}</span>
                    <span>{{ item.views }} 阅读</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="detail-sidebar">
          <div class="sidebar-card">
            <h3 class="sidebar-title">热门推荐</h3>
            <div class="hot-list">
              <div 
                v-for="(news, index) in hotNews" 
                :key="news.id" 
                class="hot-item"
                @click="goToDetail(news.id)"
              >
                <span class="hot-rank" :class="{ 'is-top': index < 3 }">
                  {{ index + 1 }}
                </span>
                <span class="hot-title">{{ news.title }}</span>
              </div>
            </div>
          </div>
          
          <div class="sidebar-card cta-card">
            <div class="cta-icon">
              <el-icon :size="48"><CustomerService /></el-icon>
            </div>
            <h3 class="sidebar-title">需要专业建议？</h3>
            <p class="cta-desc">我们的留学顾问拥有丰富的经验，可为您提供一对一的专业咨询服务</p>
            <div class="contact-info">
              <div class="contact-item">
                <el-icon><Phone /></el-icon>
                <span>400-888-8888</span>
              </div>
              <div class="contact-item">
                <el-icon><ChatDotRound /></el-icon>
                <span>微信: studyabroad888</span>
              </div>
            </div>
            <el-button type="primary" block @click="goToConsult">
              免费留学咨询
            </el-button>
          </div>
          
          <div class="sidebar-card">
            <h3 class="sidebar-title">资讯分类</h3>
            <div class="category-list">
              <router-link 
                to="/news" 
                class="category-item"
                @click="selectedCategory = '全部'"
              >
                全部资讯
              </router-link>
              <router-link 
                to="/news" 
                class="category-item"
                @click="selectedCategory = '排名资讯'"
              >
                排名资讯
              </router-link>
              <router-link 
                to="/news" 
                class="category-item"
                @click="selectedCategory = '签证政策'"
              >
                签证政策
              </router-link>
              <router-link 
                to="/news" 
                class="category-item"
                @click="selectedCategory = '费用攻略'"
              >
                费用攻略
              </router-link>
              <router-link 
                to="/news" 
                class="category-item"
                @click="selectedCategory = '考试资讯'"
              >
                考试资讯
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { newsData } from '../data/mockData'

const route = useRoute()
const router = useRouter()

const news = ref(null)
const selectedCategory = ref('全部')

const hotNews = computed(() => {
  return [...newsData].sort((a, b) => b.views - a.views).slice(0, 6)
})

const relatedNews = computed(() => {
  if (!news.value) return []
  return newsData
    .filter(item => item.id !== news.value.id)
    .filter(item => 
      item.category === news.value.category ||
      item.tags.some(tag => news.value.tags.includes(tag))
    )
    .slice(0, 3)
})

const formattedContent = computed(() => {
  if (!news.value) return []
  return news.value.content.split('\n\n').filter(p => p.trim())
})

onMounted(() => {
  const id = parseInt(route.params.id)
  news.value = newsData.find(item => item.id === id)
  
  if (news.value) {
    document.title = `${news.value.title} - 留学咨询网`
  }
})

const goToDetail = (id) => {
  router.push(`/news/${id}`)
}

const goToConsult = () => {
  router.push('/consult')
}

const handleCollect = () => {
  ElMessage.success('收藏成功！')
}
</script>

<style scoped>
.news-detail-page {
  min-height: calc(100vh - 400px);
  background: #f5f7fa;
}

.breadcrumb-section {
  background: #fff;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
}

.backtop-btn {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
}

.detail-wrapper {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 30px;
  padding: 30px 0;
}

.detail-main {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.article-header {
  padding-bottom: 24px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 24px;
}

.article-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 20px;
  line-height: 1.4;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #999;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.article-tags .tag {
  font-size: 13px;
  padding: 6px 14px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  color: #1890ff;
  border-radius: 20px;
}

.article-image {
  width: 100%;
  height: 400px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 24px;
}

.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-body {
  font-size: 16px;
  color: #333;
  line-height: 2;
}

.article-body p {
  margin: 0 0 20px;
  text-indent: 2em;
}

.article-body p:last-child {
  margin-bottom: 0;
}

.article-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 0;
  margin-top: 24px;
  border-top: 1px solid #f0f0f0;
}

.action-left {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.share-btn {
  color: #666;
  padding: 8px 12px;
}

.share-btn:hover {
  color: #1890ff;
}

.related-section {
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 24px;
  color: #1a1a1a;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title::before {
  content: '';
  width: 4px;
  height: 20px;
  background: linear-gradient(180deg, #1890ff, #52c41a);
  border-radius: 2px;
}

.related-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.related-item {
  cursor: pointer;
  transition: all 0.3s ease;
}

.related-item:hover {
  transform: translateY(-4px);
}

.related-item:hover .related-title {
  color: #1890ff;
}

.related-image {
  width: 100%;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
}

.related-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.related-item:hover .related-image img {
  transform: scale(1.05);
}

.related-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin: 0 0 8px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.3s ease;
}

.related-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
}

.detail-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.sidebar-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 20px;
  color: #1a1a1a;
  display: flex;
  align-items: center;
  gap: 8px;
}

.sidebar-title::before {
  content: '';
  width: 4px;
  height: 16px;
  background: linear-gradient(180deg, #1890ff, #52c41a);
  border-radius: 2px;
}

.hot-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hot-item {
  display: flex;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.hot-item:hover {
  padding-left: 4px;
}

.hot-item:hover .hot-title {
  color: #1890ff;
}

.hot-rank {
  width: 24px;
  height: 24px;
  background: #f5f7fa;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: #999;
  flex-shrink: 0;
}

.hot-rank.is-top {
  background: linear-gradient(135deg, #1890ff, #52c41a);
  color: #fff;
}

.hot-title {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.3s ease;
}

.cta-card {
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.05), rgba(82, 196, 26, 0.05));
  border: 1px dashed #1890ff;
  text-align: center;
}

.cta-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin: 0 auto 16px;
}

.cta-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 20px;
  line-height: 1.6;
}

.contact-info {
  margin-bottom: 20px;
}

.contact-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  color: #333;
  margin-bottom: 10px;
}

.contact-item .el-icon {
  color: #1890ff;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.category-item {
  display: block;
  padding: 12px 16px;
  font-size: 14px;
  color: #666;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.category-item:hover {
  background: rgba(24, 144, 255, 0.05);
  color: #1890ff;
}

@media (max-width: 1024px) {
  .detail-wrapper {
    grid-template-columns: 1fr;
  }
  
  .detail-sidebar {
    order: -1;
  }
  
  .related-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .detail-main {
    padding: 16px;
  }
  
  .article-title {
    font-size: 22px;
  }
  
  .article-meta {
    flex-wrap: wrap;
    gap: 12px;
  }
  
  .article-image {
    height: 250px;
  }
  
  .article-body {
    font-size: 15px;
  }
  
  .article-actions {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
  
  .related-list {
    grid-template-columns: 1fr;
  }
}
</style>
