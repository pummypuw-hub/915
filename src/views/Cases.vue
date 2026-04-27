<template>
  <div class="cases-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">成功案例</h1>
        <p class="page-subtitle">10,000+真实申请案例，见证留学梦想的实现</p>
      </div>
    </div>
    
    <div class="container">
      <div class="cases-wrapper">
        <div class="filter-section">
          <div class="filter-row">
            <span class="filter-label">留学国家：</span>
            <el-radio-group v-model="filters.country" size="large">
              <el-radio-button label="全部">全部</el-radio-button>
              <el-radio-button label="美国">美国</el-radio-button>
              <el-radio-button label="英国">英国</el-radio-button>
              <el-radio-button label="澳洲">澳洲</el-radio-button>
              <el-radio-button label="加拿大">加拿大</el-radio-button>
              <el-radio-button label="新加坡">新加坡</el-radio-button>
            </el-radio-group>
          </div>
          
          <div class="filter-row">
            <span class="filter-label">申请学历：</span>
            <el-select v-model="filters.degree" placeholder="选择学历" clearable style="width: 150px;">
              <el-option label="本科" value="本科" />
              <el-option label="硕士" value="硕士" />
              <el-option label="博士" value="博士" />
            </el-select>
            
            <span class="filter-label" style="margin-left: 20px;">专业方向：</span>
            <el-select v-model="filters.major" placeholder="选择专业" clearable filterable style="width: 180px;">
              <el-option label="商科" value="商科" />
              <el-option label="理工科" value="理工科" />
              <el-option label="艺术设计" value="艺术设计" />
              <el-option label="人文社科" value="人文社科" />
              <el-option label="医学健康" value="医学健康" />
            </el-select>
            
            <span class="filter-label" style="margin-left: 20px;">搜索：</span>
            <el-input 
              v-model="filters.keyword" 
              placeholder="搜索院校或学生背景" 
              clearable
              style="width: 250px;"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>
          
          <div class="filter-tags">
            <span class="filter-label">热门标签：</span>
            <span 
              class="tag-btn" 
              :class="{ 'is-active': activeTags.includes('低GPA逆袭') }"
              @click="toggleTag('低GPA逆袭')"
            >
              低GPA逆袭
            </span>
            <span 
              class="tag-btn" 
              :class="{ 'is-active': activeTags.includes('跨专业申请') }"
              @click="toggleTag('跨专业申请')"
            >
              跨专业申请
            </span>
            <span 
              class="tag-btn" 
              :class="{ 'is-active': activeTags.includes('藤校/G5') }"
              @click="toggleTag('藤校/G5')"
            >
              藤校/G5
            </span>
            <span 
              class="tag-btn" 
              :class="{ 'is-active': activeTags.includes('全奖录取') }"
              @click="toggleTag('全奖录取')"
            >
              全奖录取
            </span>
            <span 
              class="tag-btn" 
              :class="{ 'is-active': activeTags.includes('双非逆袭') }"
              @click="toggleTag('双非逆袭')"
            >
              双非逆袭
            </span>
          </div>
        </div>
        
        <div class="cases-content">
          <div class="results-summary">
            <span>共找到 <strong>{{ filteredCases.length }}</strong> 个成功案例</span>
            <el-select v-model="filters.sortBy" placeholder="排序方式" style="width: 150px;">
              <el-option label="最新发布" value="latest" />
              <el-option label="浏览最多" value="popular" />
              <el-option label="录取院校排名" value="ranking" />
            </el-select>
          </div>
          
          <div class="cases-grid">
            <div 
              v-for="caseItem in paginatedCases" 
              :key="caseItem.id" 
              class="case-card"
              @click="goToDetail(caseItem.id)"
            >
              <div class="case-image">
                <img :src="caseItem.image" :alt="caseItem.title" />
                <div class="case-overlay">
                  <el-button type="primary">
                    查看详情
                    <el-icon><ArrowRight /></el-icon>
                  </el-button>
                </div>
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
                </div>
                
                <div class="case-stats">
                  <div class="stat">
                    <span class="stat-label">GPA</span>
                    <span class="stat-value">{{ caseItem.background.gpa }}</span>
                  </div>
                  <div class="stat">
                    <span class="stat-label">语言</span>
                    <span class="stat-value">{{ caseItem.background.toefl || caseItem.background.ielts || '无' }}</span>
                  </div>
                  <div class="stat">
                    <span class="stat-label">录取院校</span>
                    <span class="stat-value highlight">{{ caseItem.result.finalChoice }}</span>
                  </div>
                </div>
                
                <div class="case-highlights">
                  <h4>申请亮点</h4>
                  <ul>
                    <li v-for="(highlight, index) in caseItem.applicationHighlights.slice(0, 2)" :key="index">
                      <el-icon><Check /></el-icon>
                      {{ highlight }}
                    </li>
                  </ul>
                </div>
                
                <div class="case-footer">
                  <span class="case-views">
                    <el-icon><View /></el-icon>
                    {{ caseItem.views }} 阅读
                  </span>
                  <span class="case-date">{{ caseItem.date }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="pagination-wrapper" v-if="filteredCases.length > 0">
            <el-pagination
              v-model:current-page="currentPage"
              :page-size="pageSize"
              :total="filteredCases.length"
              layout="total, prev, pager, next, jumper"
              :page-sizes="[6, 12, 24]"
              @size-change="handleSizeChange"
              @current-change="handlePageChange"
            />
          </div>
          
          <el-empty v-else description="暂无符合条件的案例，请调整筛选条件" />
        </div>
        
        <div class="stats-section">
          <div class="container">
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon :size="48"><User /></el-icon>
                </div>
                <div class="stat-number">10,000+</div>
                <div class="stat-label">成功案例</div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon :size="48"><Medal /></el-icon>
                </div>
                <div class="stat-number">98%</div>
                <div class="stat-label">申请成功率</div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon :size="48"><Trophy /></el-icon>
                </div>
                <div class="stat-number">1,200+</div>
                <div class="stat-label">藤校/G5录取</div>
              </div>
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon :size="48"><Star /></el-icon>
                </div>
                <div class="stat-number">5,000+</div>
                <div class="stat-label">奖学金案例</div>
              </div>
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
import { casesData, countries, majors } from '../data/mockData'

const router = useRouter()

const currentPage = ref(1)
const pageSize = ref(6)
const activeTags = ref([])

const filters = ref({
  country: '全部',
  degree: '',
  major: '',
  keyword: '',
  sortBy: 'latest'
})

const toggleTag = (tag) => {
  const index = activeTags.value.indexOf(tag)
  if (index > -1) {
    activeTags.value.splice(index, 1)
  } else {
    activeTags.value.push(tag)
  }
}

const filteredCases = computed(() => {
  let result = [...casesData]
  
  if (filters.value.country !== '全部') {
    result = result.filter(c => c.tags.includes(filters.value.country))
  }
  
  if (filters.value.degree) {
    result = result.filter(c => c.tags.includes(filters.value.degree))
  }
  
  if (filters.value.major) {
    result = result.filter(c => c.tags.includes(filters.value.major))
  }
  
  if (filters.value.keyword) {
    const keyword = filters.value.keyword.toLowerCase()
    result = result.filter(c => 
      c.title.toLowerCase().includes(keyword) ||
      c.studentName.toLowerCase().includes(keyword) ||
      c.background.university.toLowerCase().includes(keyword) ||
      c.result.finalChoice.toLowerCase().includes(keyword)
    )
  }
  
  if (activeTags.value.length > 0) {
    result = result.filter(c => 
      activeTags.value.some(tag => c.tags.includes(tag))
    )
  }
  
  switch (filters.value.sortBy) {
    case 'popular':
      result.sort((a, b) => b.views - a.views)
      break
    case 'ranking':
      result.sort((a, b) => {
        const rankA = parseInt(a.tags.find(t => t.includes('排名'))) || 999
        const rankB = parseInt(b.tags.find(t => t.includes('排名'))) || 999
        return rankA - rankB
      })
      break
    default:
      break
  }
  
  return result
})

const paginatedCases = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredCases.value.slice(start, end)
})

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
}

const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToDetail = (id) => {
  router.push(`/cases/${id}`)
}
</script>

<style scoped>
.cases-page {
  min-height: calc(100vh - 400px);
  background: #f5f7fa;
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

.cases-wrapper {
  padding: 30px 0;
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
  margin-bottom: 20px;
}

.filter-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.filter-tags {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 20px;
  margin-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.tag-btn {
  padding: 8px 16px;
  font-size: 13px;
  background: #f5f7fa;
  color: #666;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tag-btn:hover {
  background: rgba(24, 144, 255, 0.1);
  color: #1890ff;
}

.tag-btn.is-active {
  background: linear-gradient(135deg, #1890ff, #52c41a);
  color: #fff;
}

.results-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 12px 20px;
  background: #fff;
  border-radius: 8px;
}

.results-summary strong {
  color: #1890ff;
  font-size: 18px;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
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

.case-card:hover .case-overlay {
  opacity: 1;
}

.case-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.case-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.case-card:hover .case-image img {
  transform: scale(1.05);
}

.case-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(24, 144, 255, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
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
  font-weight: 500;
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
  transition: color 0.3s ease;
}

.case-card:hover .case-title {
  color: #1890ff;
}

.case-student {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 8px;
  margin-bottom: 16px;
}

.student-avatar {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.student-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.student-name {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a1a;
}

.student-school {
  font-size: 12px;
  color: #666;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.case-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.case-stats .stat {
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 11px;
  color: #999;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.stat-value.highlight {
  color: #1890ff;
  font-size: 13px;
}

.case-highlights {
  margin-bottom: 16px;
}

.case-highlights h4 {
  font-size: 13px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #666;
}

.case-highlights ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.case-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 12px;
  color: #666;
  margin-bottom: 6px;
  line-height: 1.5;
}

.case-highlights li .el-icon {
  color: #52c41a;
  flex-shrink: 0;
  margin-top: 2px;
}

.case-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #999;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.case-views {
  display: flex;
  align-items: center;
  gap: 4px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}

.stats-section {
  background: linear-gradient(135deg, #1890ff 0%, #52c41a 100%);
  padding: 50px 0;
  margin-top: 60px;
  border-radius: 16px;
  color: #fff;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
}

.stats-section .stat-card {
  text-align: center;
}

.stats-section .stat-icon {
  margin-bottom: 16px;
  opacity: 0.9;
}

.stats-section .stat-number {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 8px;
}

.stats-section .stat-label {
  font-size: 14px;
  opacity: 0.9;
}

@media (max-width: 1024px) {
  .cases-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 40px 0;
  }
  
  .page-title {
    font-size: 28px;
  }
  
  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-label {
    margin-bottom: 4px;
  }
  
  .cases-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .stats-section .stat-number {
    font-size: 28px;
  }
}
</style>
