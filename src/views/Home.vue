<template>
  <div class="home-page">
    <section class="hero-section">
      <el-carousel 
        :interval="4000" 
        height="500px" 
        arrow="always"
        indicator-position="outside"
      >
        <el-carousel-item v-for="slide in heroSlides" :key="slide.id">
          <div class="hero-slide" :style="{ background: slide.background }">
            <div class="container">
              <div class="hero-content">
                <h1 class="hero-title">{{ slide.title }}</h1>
                <p class="hero-subtitle">{{ slide.subtitle }}</p>
                <div class="hero-actions">
                  <el-button type="primary" size="large" @click="goToConsult">
                    免费留学评估
                  </el-button>
                  <el-button size="large" @click="goToSchools">
                    浏览热门院校
                  </el-button>
                </div>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>
    
    <section class="quick-entrance-section">
      <div class="container">
        <div class="entrance-grid">
          <div 
            v-for="item in quickEntrances" 
            :key="item.id" 
            class="entrance-item"
            @click="handleEntranceClick(item.path)"
          >
            <div class="entrance-icon" :style="{ background: item.bgColor }">
              <el-icon :size="36"><component :is="item.icon" /></el-icon>
            </div>
            <h3 class="entrance-title">{{ item.title }}</h3>
            <p class="entrance-desc">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>
    
    <section class="section news-section">
      <div class="container">
        <h2 class="section-title">留学资讯</h2>
        <div class="news-grid">
          <div 
            v-for="news in newsData.slice(0, 3)" 
            :key="news.id" 
            class="news-card"
            @click="goToNewsDetail(news.id)"
          >
            <div class="news-image">
              <img :src="news.image" :alt="news.title" />
              <span class="news-category">{{ news.category }}</span>
            </div>
            <div class="news-content">
              <h3 class="news-title">{{ news.title }}</h3>
              <p class="news-summary">{{ news.summary }}</p>
              <div class="news-meta">
                <span class="news-date">
                  <el-icon><Calendar /></el-icon>
                  {{ news.date }}
                </span>
                <span class="news-views">
                  <el-icon><View /></el-icon>
                  {{ news.views }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="section-footer">
          <el-button type="primary" @click="goToNews">
            查看更多资讯
            <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </section>
    
    <section class="section schools-section">
      <div class="container">
        <h2 class="section-title">热门院校</h2>
        
        <div class="country-tabs">
          <el-radio-group v-model="selectedCountry" size="large">
            <el-radio-button 
              v-for="country in popularCountries" 
              :key="country" 
              :label="country"
            >
              {{ country }}
            </el-radio-button>
          </el-radio-group>
        </div>
        
        <div class="schools-grid">
          <div 
            v-for="school in filteredSchools" 
            :key="school.id" 
            class="school-card"
            @click="goToSchoolDetail(school.id)"
          >
            <div class="school-header">
              <div class="school-logo">
                <div class="logo-placeholder">
                  <el-icon :size="40"><School /></el-icon>
                </div>
              </div>
              <div class="school-info">
                <h3 class="school-name">{{ school.name }}</h3>
                <p class="school-english">{{ school.englishName }}</p>
                <div class="school-location">
                  <el-icon><Location /></el-icon>
                  {{ school.location }}
                </div>
              </div>
              <div class="school-ranking">
                <span class="ranking-badge">{{ school.ranking }}</span>
                <span class="ranking-label">QS排名: {{ school.qsRanking }}</span>
              </div>
            </div>
            
            <div class="school-majors">
              <span class="major-tag" v-for="major in school.majors.slice(0, 4)" :key="major">
                {{ major }}
              </span>
            </div>
            
            <div class="school-stats">
              <div class="stat-item">
                <span class="stat-value">{{ school.tuition }}</span>
                <span class="stat-label">学费/年</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ school.acceptanceRate }}</span>
                <span class="stat-label">录取率</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ school.internationalStudentRate }}%</span>
                <span class="stat-label">国际学生</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="section-footer">
          <el-button type="primary" @click="goToSchools">
            查看全部院校
            <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </section>
    
    <section class="section stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">
              <el-icon :size="48"><User /></el-icon>
            </div>
            <div class="stat-number">10,000+</div>
            <div class="stat-text">成功案例</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <el-icon :size="48"><Medal /></el-icon>
            </div>
            <div class="stat-number">98%</div>
            <div class="stat-text">申请成功率</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <el-icon :size="48"><OfficeBuilding /></el-icon>
            </div>
            <div class="stat-number">500+</div>
            <div class="stat-text">合作院校</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <el-icon :size="48"><ChatDotRound /></el-icon>
            </div>
            <div class="stat-number">24h</div>
            <div class="stat-text">响应时间</div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="section cases-section">
      <div class="container">
        <h2 class="section-title">成功案例</h2>
        <div class="cases-grid">
          <div 
            v-for="caseItem in casesData.slice(0, 3)" 
            :key="caseItem.id" 
            class="case-card"
            @click="goToCaseDetail(caseItem.id)"
          >
            <div class="case-image">
              <img :src="caseItem.image" :alt="caseItem.title" />
            </div>
            <div class="case-content">
              <div class="case-tags">
                <span class="case-tag" v-for="tag in caseItem.tags.slice(0, 3)" :key="tag">
                  {{ tag }}
                </span>
              </div>
              <h3 class="case-title">{{ caseItem.title }}</h3>
              <div class="case-student">
                <div class="student-avatar">
                  <el-icon><User /></el-icon>
                </div>
                <div class="student-info">
                  <span class="student-name">{{ caseItem.studentName }}</span>
                  <span class="student-school">{{ caseItem.background.university }}</span>
                </div>
                <div class="result-badge">
                  <el-icon><Check /></el-icon>
                  {{ caseItem.result.finalChoice }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="section-footer">
          <el-button type="primary" @click="goToCases">
            查看更多案例
            <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </section>
    
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>准备好开启您的留学之旅了吗？</h2>
          <p>立即获取免费留学评估，专业顾问为您定制专属方案</p>
          <div class="cta-actions">
            <el-button type="primary" size="large" @click="goToConsult">
              <el-icon><Phone /></el-icon>
              立即咨询
            </el-button>
            <el-button size="large" @click="goToEvaluation">
              <el-icon><Edit /></el-icon>
              免费评估
            </el-button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { newsData, schoolsData, casesData } from '../data/mockData'

const router = useRouter()

const selectedCountry = ref('全部')

const popularCountries = ['全部', '美国', '英国', '澳洲', '加拿大', '新加坡']

const heroSlides = [
  {
    id: 1,
    title: '专业留学规划服务',
    subtitle: '10年行业经验，帮助万余名学生实现留学梦想',
    background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)'
  },
  {
    id: 2,
    title: '一站式留学解决方案',
    subtitle: '从选校规划到签证申请，全程专业顾问陪伴',
    background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)'
  },
  {
    id: 3,
    title: '98%申请成功率',
    subtitle: '藤校/G5/OFFER收割机，您的留学梦想我们来实现',
    background: 'linear-gradient(135deg, #faad14 0%, #ffc53d 100%)'
  }
]

const quickEntrances = [
  {
    id: 1,
    title: '留学资讯',
    description: '最新留学政策与资讯',
    icon: 'News',
    bgColor: 'linear-gradient(135deg, #1890ff, #40a9ff)',
    path: '/news'
  },
  {
    id: 2,
    title: '院校查询',
    description: '500+海外名校信息',
    icon: 'OfficeBuilding',
    bgColor: 'linear-gradient(135deg, #52c41a, #73d13d)',
    path: '/schools'
  },
  {
    id: 3,
    title: '申请评估',
    description: '免费背景评估服务',
    icon: 'DataAnalysis',
    bgColor: 'linear-gradient(135deg, #faad14, #ffc53d)',
    path: '/evaluation'
  },
  {
    id: 4,
    title: '成功案例',
    description: '真实申请成功案例',
    icon: 'Medal',
    bgColor: 'linear-gradient(135deg, #f56c6c, #f78989)',
    path: '/cases'
  },
  {
    id: 5,
    title: '在线咨询',
    description: '专业顾问一对一服务',
    icon: 'ChatDotRound',
    bgColor: 'linear-gradient(135deg, #722ed1, #9254de)',
    path: '/consult'
  }
]

const filteredSchools = computed(() => {
  if (selectedCountry.value === '全部') {
    return schoolsData
  }
  return schoolsData.filter(school => school.country === selectedCountry.value)
})

const handleEntranceClick = (path) => {
  router.push(path)
}

const goToNews = () => router.push('/news')
const goToNewsDetail = (id) => router.push(`/news/${id}`)
const goToSchools = () => router.push('/schools')
const goToSchoolDetail = (id) => router.push(`/schools/${id}`)
const goToCases = () => router.push('/cases')
const goToCaseDetail = (id) => router.push(`/cases/${id}`)
const goToConsult = () => router.push('/consult')
const goToEvaluation = () => router.push('/evaluation')
</script>

<style scoped>
.hero-section {
  position: relative;
}

.hero-slide {
  position: relative;
  height: 500px;
  display: flex;
  align-items: center;
}

.hero-slide::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=global%20university%20campus%20international%20students%20modern&image_size=landscape_16_9') center/cover;
  opacity: 0.2;
}

.hero-content {
  position: relative;
  z-index: 1;
  color: #fff;
  max-width: 600px;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  margin: 0 0 16px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.hero-subtitle {
  font-size: 18px;
  margin: 0 0 32px;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 16px;
}

.hero-actions .el-button {
  height: 50px;
  padding: 0 32px;
  font-size: 16px;
  border-radius: 25px;
}

.hero-actions .el-button--primary {
  background: #fff;
  color: #1890ff;
  border: none;
}

.hero-actions .el-button--default {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.quick-entrance-section {
  margin-top: -60px;
  position: relative;
  z-index: 10;
}

.entrance-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.entrance-item {
  background: #fff;
  border-radius: 16px;
  padding: 30px 20px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
}

.entrance-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.entrance-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: #fff;
}

.entrance-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #1a1a1a;
}

.entrance-desc {
  font-size: 13px;
  color: #666;
  margin: 0;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 40px;
}

.news-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
}

.news-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.news-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.news-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.news-card:hover .news-image img {
  transform: scale(1.05);
}

.news-category {
  position: absolute;
  top: 16px;
  left: 16px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  color: #fff;
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 20px;
}

.news-content {
  padding: 20px;
}

.news-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 12px;
  color: #1a1a1a;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-summary {
  font-size: 14px;
  color: #666;
  margin: 0 0 16px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #999;
}

.news-meta .el-icon {
  margin-right: 4px;
}

.country-tabs {
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
}

.country-tabs .el-radio-group {
  background: #f5f7fa;
  padding: 8px;
  border-radius: 12px;
}

.country-tabs :deep(.el-radio-button__inner) {
  border: none;
  border-radius: 8px;
  background: transparent;
  padding: 12px 24px;
}

.country-tabs :deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
  background: #1890ff;
  color: #fff;
  box-shadow: 0 2px 8px rgba(24, 144, 255, 0.3);
}

.schools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  margin-bottom: 40px;
}

.school-card {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
}

.school-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.school-header {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.school-logo {
  flex-shrink: 0;
}

.logo-placeholder {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #f0f7ff, #e6f7ff);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890ff;
}

.school-info {
  flex: 1;
}

.school-name {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 4px;
  color: #1a1a1a;
}

.school-english {
  font-size: 12px;
  color: #999;
  margin: 0 0 8px;
}

.school-location {
  font-size: 13px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 4px;
}

.school-ranking {
  text-align: center;
  flex-shrink: 0;
}

.ranking-badge {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: #1890ff;
  line-height: 1;
}

.ranking-label {
  font-size: 12px;
  color: #999;
}

.school-majors {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.major-tag {
  font-size: 12px;
  padding: 4px 12px;
  background: #f5f7fa;
  color: #666;
  border-radius: 16px;
}

.school-stats {
  display: flex;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: #999;
}

.stats-section {
  background: linear-gradient(135deg, #1890ff 0%, #52c41a 100%);
  color: #fff;
  padding: 60px 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
}

.stat-card {
  text-align: center;
}

.stat-icon {
  margin-bottom: 16px;
  opacity: 0.8;
}

.stat-number {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 8px;
}

.stat-text {
  font-size: 16px;
  opacity: 0.9;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 40px;
}

.case-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
}

.case-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.case-image {
  height: 180px;
  overflow: hidden;
}

.case-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.case-content {
  padding: 20px;
}

.case-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.case-tag {
  font-size: 11px;
  padding: 4px 10px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  color: #1890ff;
  border-radius: 12px;
}

.case-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 16px;
  color: #1a1a1a;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.case-student {
  display: flex;
  align-items: center;
  gap: 12px;
}

.student-avatar {
  width: 40px;
  height: 40px;
  background: #f0f7ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890ff;
  flex-shrink: 0;
}

.student-info {
  flex: 1;
  min-width: 0;
}

.student-name {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 2px;
}

.student-school {
  display: block;
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  padding: 6px 12px;
  background: linear-gradient(135deg, rgba(82, 196, 26, 0.1), rgba(115, 209, 61, 0.1));
  color: #52c41a;
  border-radius: 20px;
  font-weight: 500;
}

.cta-section {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 80px 0;
  text-align: center;
  color: #fff;
}

.cta-section h2 {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 16px;
}

.cta-section p {
  font-size: 18px;
  margin: 0 0 40px;
  opacity: 0.8;
}

.cta-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.cta-actions .el-button {
  height: 56px;
  padding: 0 40px;
  font-size: 18px;
  border-radius: 28px;
}

.cta-actions .el-button--primary {
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border: none;
}

.section-footer {
  text-align: center;
}

@media (max-width: 1024px) {
  .hero-title {
    font-size: 36px;
  }
  
  .entrance-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .news-grid,
  .cases-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .schools-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-slide {
    height: 400px;
  }
  
  .hero-title {
    font-size: 28px;
  }
  
  .hero-subtitle {
    font-size: 14px;
  }
  
  .hero-actions {
    flex-direction: column;
  }
  
  .quick-entrance-section {
    margin-top: -30px;
    padding: 0 15px;
  }
  
  .entrance-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  
  .entrance-item {
    padding: 20px 15px;
  }
  
  .entrance-icon {
    width: 60px;
    height: 60px;
  }
  
  .news-grid,
  .cases-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .country-tabs {
    overflow-x: auto;
    padding-bottom: 10px;
  }
  
  .country-tabs .el-radio-group {
    display: flex;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .stat-number {
    font-size: 32px;
  }
  
  .cta-section {
    padding: 50px 0;
  }
  
  .cta-section h2 {
    font-size: 24px;
  }
  
  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
