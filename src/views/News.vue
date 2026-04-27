<template>
  <div class="news-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">留学资讯</h1>
        <p class="page-subtitle">掌握最新留学动态，了解政策变化与申请技巧</p>
      </div>
    </div>
    
    <div class="container">
      <div class="news-wrapper">
        <div class="filter-section">
          <div class="filter-row">
            <span class="filter-label">资讯分类：</span>
            <el-radio-group v-model="selectedCategory" size="large">
              <el-radio-button label="全部">全部</el-radio-button>
              <el-radio-button label="排名资讯">排名资讯</el-radio-button>
              <el-radio-button label="签证政策">签证政策</el-radio-button>
              <el-radio-button label="费用攻略">费用攻略</el-radio-button>
              <el-radio-button label="考试资讯">考试资讯</el-radio-button>
            </el-radio-group>
          </div>
          
          <div class="filter-row">
            <span class="filter-label">国家筛选：</span>
            <el-select v-model="selectedCountry" placeholder="选择国家" clearable>
              <el-option 
                v-for="country in countries" 
                :key="country" 
                :label="country" 
                :value="country" 
              />
            </el-select>
            
            <span class="filter-label" style="margin-left: 20px;">搜索：</span>
            <el-input 
              v-model="searchKeyword" 
              placeholder="搜索资讯标题" 
              clearable
              style="width: 250px;"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>
        </div>
        
        <div class="news-content">
          <div class="news-main">
            <div class="news-list">
              <div 
                v-for="news in filteredNews" 
                :key="news.id" 
                class="news-item"
                @click="goToDetail(news.id)"
              >
                <div class="news-image">
                  <img :src="news.image" :alt="news.title" />
                </div>
                <div class="news-info">
                  <div class="news-meta">
                    <span class="category-tag">{{ news.category }}</span>
                    <span class="news-date">
                      <el-icon><Calendar /></el-icon>
                      {{ news.date }}
                    </span>
                    <span class="news-views">
                      <el-icon><View /></el-icon>
                      {{ news.views }}阅读
                    </span>
                  </div>
                  <h3 class="news-title">{{ news.title }}</h3>
                  <p class="news-summary">{{ news.summary }}</p>
                  <div class="news-tags">
                    <span class="tag" v-for="tag in news.tags" :key="tag">
                      {{ tag }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="pagination-wrapper" v-if="filteredNews.length > 0">
              <el-pagination
                v-model:current-page="currentPage"
                :page-size="pageSize"
                :total="filteredNews.length"
                layout="prev, pager, next"
                @current-change="handlePageChange"
              />
            </div>
            
            <el-empty v-else description="暂无相关资讯" />
          </div>
          
          <div class="news-sidebar">
            <div class="sidebar-card">
              <h3 class="sidebar-title">热门资讯</h3>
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
            
            <div class="sidebar-card">
              <h3 class="sidebar-title">资讯标签</h3>
              <div class="tag-cloud">
                <span 
                  v-for="tag in allTags" 
                  :key="tag" 
                  class="cloud-tag"
                  :class="{ 'is-active': activeTags.includes(tag) }"
                  @click="toggleTag(tag)"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            
            <div class="sidebar-card cta-card">
              <h3 class="sidebar-title">获取最新资讯</h3>
              <p class="cta-desc">订阅我们的留学资讯，第一时间获取政策更新</p>
              <el-input 
                v-model="subscribeEmail" 
                placeholder="请输入邮箱"
                style="margin-bottom: 12px;"
              >
                <template #prefix>
                  <el-icon><Message /></el-icon>
                </template>
              </el-input>
              <el-button type="primary" block @click="handleSubscribe">
                立即订阅
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { newsData, countries } from '../data/mockData'

const router = useRouter()

const selectedCategory = ref('全部')
const selectedCountry = ref('')
const searchKeyword = ref('')
const activeTags = ref([])
const currentPage = ref(1)
const pageSize = ref(6)
const subscribeEmail = ref('')

const allTags = computed(() => {
  const tags = new Set()
  newsData.forEach(news => {
    news.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const hotNews = computed(() => {
  return [...newsData].sort((a, b) => b.views - a.views).slice(0, 5)
})

const filteredNews = computed(() => {
  let result = [...newsData]
  
  if (selectedCategory.value !== '全部') {
    result = result.filter(news => news.category === selectedCategory.value)
  }
  
  if (selectedCountry.value) {
    result = result.filter(news => 
      news.title.includes(selectedCountry.value) || 
      news.summary.includes(selectedCountry.value)
    )
  }
  
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(news => 
      news.title.toLowerCase().includes(keyword) ||
      news.summary.toLowerCase().includes(keyword)
    )
  }
  
  if (activeTags.value.length > 0) {
    result = result.filter(news => 
      activeTags.value.some(tag => news.tags.includes(tag))
    )
  }
  
  return result
})

const toggleTag = (tag) => {
  const index = activeTags.value.indexOf(tag)
  if (index > -1) {
    activeTags.value.splice(index, 1)
  } else {
    activeTags.value.push(tag)
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToDetail = (id) => {
  router.push(`/news/${id}`)
}

const handleSubscribe = () => {
  if (!subscribeEmail.value) {
    ElMessage.warning('请输入邮箱地址')
    return
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(subscribeEmail.value)) {
    ElMessage.warning('请输入有效的邮箱地址')
    return
  }
  
  ElMessage.success('订阅成功！我们将定期发送最新资讯到您的邮箱')
  subscribeEmail.value = ''
}
</script>

<style scoped>
.news-page {
  min-height: calc(100vh - 400px);
}

.page-header {
  background: linear-gradient(135deg, #1890ff 0%, #40a9ff 100%);
  padding: 60px 0;
  text-align: center;
  color: #fff;
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 12px;
}

.page-subtitle {
  font-size: 16px;
  margin: 0;
  opacity: 0.9;
}

.news-wrapper {
  padding: 40px 0;
}

.filter-section {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  margin-bottom: 30px;
}

.filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.filter-row:not(:last-child) {
  margin-bottom: 16px;
}

.filter-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.news-content {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 30px;
}

.news-main {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.news-item {
  display: flex;
  gap: 20px;
  padding-bottom: 24px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.news-item:hover {
  padding-left: 10px;
}

.news-item:hover .news-image img {
  transform: scale(1.05);
}

.news-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.news-image {
  width: 240px;
  height: 160px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
}

.news-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.news-info {
  flex: 1;
  min-width: 0;
}

.news-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 10px;
}

.category-tag {
  font-size: 12px;
  padding: 4px 12px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  color: #1890ff;
  border-radius: 20px;
  font-weight: 500;
}

.news-date,
.news-views {
  font-size: 12px;
  color: #999;
  display: flex;
  align-items: center;
  gap: 4px;
}

.news-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 12px;
  color: #1a1a1a;
  line-height: 1.5;
  transition: color 0.3s ease;
}

.news-item:hover .news-title {
  color: #1890ff;
}

.news-summary {
  font-size: 14px;
  color: #666;
  margin: 0 0 12px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  font-size: 12px;
  padding: 4px 10px;
  background: #f5f7fa;
  color: #666;
  border-radius: 12px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.news-sidebar {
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

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cloud-tag {
  font-size: 13px;
  padding: 6px 14px;
  background: #f5f7fa;
  color: #666;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cloud-tag:hover {
  background: rgba(24, 144, 255, 0.1);
  color: #1890ff;
}

.cloud-tag.is-active {
  background: linear-gradient(135deg, #1890ff, #52c41a);
  color: #fff;
}

.cta-card {
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.05), rgba(82, 196, 26, 0.05));
  border: 1px dashed #1890ff;
}

.cta-desc {
  font-size: 13px;
  color: #666;
  margin: 0 0 16px;
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .news-content {
    grid-template-columns: 1fr;
  }
  
  .news-sidebar {
    order: -1;
  }
  
  .filter-row {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .filter-label {
    margin-bottom: 8px;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 40px 0;
  }
  
  .page-title {
    font-size: 28px;
  }
  
  .news-item {
    flex-direction: column;
  }
  
  .news-image {
    width: 100%;
    height: 200px;
  }
  
  .news-main {
    padding: 16px;
  }
}
</style>
