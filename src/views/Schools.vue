<template>
  <div class="schools-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">院校查询</h1>
        <p class="page-subtitle">500+海外名校，助您找到最适合的留学目标</p>
      </div>
    </div>
    
    <div class="container">
      <div class="schools-wrapper">
        <div class="filter-section">
          <div class="filter-row">
            <span class="filter-label">留学国家：</span>
            <el-select 
              v-model="filters.country" 
              placeholder="选择国家" 
              clearable
              style="width: 150px;"
            >
              <el-option 
                v-for="country in countries" 
                :key="country" 
                :label="country" 
                :value="country" 
              />
            </el-select>
            
            <span class="filter-label" style="margin-left: 20px;">申请学历：</span>
            <el-select 
              v-model="filters.degree" 
              placeholder="选择学历" 
              clearable
              style="width: 150px;"
            >
              <el-option 
                v-for="degree in degrees" 
                :key="degree" 
                :label="degree" 
                :value="degree" 
              />
            </el-select>
            
            <span class="filter-label" style="margin-left: 20px;">意向专业：</span>
            <el-select 
              v-model="filters.major" 
              placeholder="选择专业" 
              clearable
              filterable
              style="width: 180px;"
            >
              <el-option 
                v-for="major in majors" 
                :key="major" 
                :label="major" 
                :value="major" 
              />
            </el-select>
          </div>
          
          <div class="filter-row">
            <span class="filter-label">QS排名：</span>
            <el-slider 
              v-model="filters.rankingRange" 
              :min="1" 
              :max="200" 
              :step="10"
              range
              :marks="rankingMarks"
              style="width: 400px; margin: 0 20px;"
            />
            
            <span class="filter-label" style="margin-left: 20px;">排序方式：</span>
            <el-select v-model="filters.sortBy" placeholder="选择排序" style="width: 150px;">
              <el-option label="QS排名由高到低" value="qsAsc" />
              <el-option label="QS排名由低到高" value="qsDesc" />
              <el-option label="录取率低到高" value="acceptanceAsc" />
            </el-select>
          </div>
          
          <div class="filter-actions">
            <el-button type="primary" @click="applyFilters">
              <el-icon><Search /></el-icon>
              筛选院校
            </el-button>
            <el-button @click="resetFilters">
              <el-icon><Refresh /></el-icon>
              重置条件
            </el-button>
          </div>
        </div>
        
        <div class="schools-content">
          <div class="results-summary">
            <span>共找到 <strong>{{ filteredSchools.length }}</strong> 所院校</span>
            <div class="view-toggle">
              <el-button 
                :type="viewMode === 'grid' ? 'primary' : 'default'" 
                size="small"
                @click="viewMode = 'grid'"
              >
                <el-icon><Grid /></el-icon>
              </el-button>
              <el-button 
                :type="viewMode === 'list' ? 'primary' : 'default'" 
                size="small"
                @click="viewMode = 'list'"
              >
                <el-icon><List /></el-icon>
              </el-button>
            </div>
          </div>
          
          <div class="schools-main">
            <div v-if="viewMode === 'grid'" class="schools-grid">
              <div 
                v-for="school in paginatedSchools" 
                :key="school.id" 
                class="school-card"
                @click="goToDetail(school.id)"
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
                    <span class="ranking-badge">{{ school.qsRanking }}</span>
                    <span class="ranking-label">QS排名</span>
                  </div>
                </div>
                
                <div class="school-tags">
                  <span class="country-tag">{{ school.country }}</span>
                  <span class="tag" v-for="major in school.majors.slice(0, 3)" :key="major">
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
                
                <div class="school-footer">
                  <div class="strengths">
                    <span class="strength-label">优势：</span>
                    <span class="strength-item" v-for="s in school.strengths.slice(0, 2)" :key="s">
                      {{ s }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div v-else class="schools-list">
              <div 
                v-for="school in paginatedSchools" 
                :key="school.id" 
                class="school-list-item"
                @click="goToDetail(school.id)"
              >
                <div class="school-left">
                  <div class="school-logo-large">
                    <div class="logo-placeholder">
                      <el-icon :size="50"><School /></el-icon>
                    </div>
                  </div>
                  <div class="school-info">
                    <div class="name-row">
                      <h3 class="school-name">{{ school.name }}</h3>
                      <span class="country-badge">{{ school.country }}</span>
                      <span class="qs-badge">QS {{ school.qsRanking }}</span>
                    </div>
                    <p class="school-english">{{ school.englishName }}</p>
                    <div class="school-meta">
                      <span>
                        <el-icon><Location /></el-icon>
                        {{ school.location }}
                      </span>
                      <span>
                        <el-icon><OfficeBuilding /></el-icon>
                        创办于 {{ school.established }}年
                      </span>
                      <span>
                        <el-icon><User /></el-icon>
                        在校学生 {{ school.studentCount.toLocaleString() }}人
                      </span>
                    </div>
                    <div class="school-majors">
                      <span class="major-label">热门专业：</span>
                      <span class="major-tag" v-for="major in school.majors.slice(0, 5)" :key="major">
                        {{ major }}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div class="school-right">
                  <div class="quick-stats">
                    <div class="stat">
                      <span class="stat-value">{{ school.tuition }}</span>
                      <span class="stat-label">学费/年</span>
                    </div>
                    <div class="stat">
                      <span class="stat-value">{{ school.acceptanceRate }}</span>
                      <span class="stat-label">录取率</span>
                    </div>
                  </div>
                  <el-button type="primary" class="detail-btn">
                    查看详情
                    <el-icon><ArrowRight /></el-icon>
                  </el-button>
                </div>
              </div>
            </div>
            
            <div class="pagination-wrapper" v-if="filteredSchools.length > 0">
              <el-pagination
                v-model:current-page="currentPage"
                :page-size="pageSize"
                :total="filteredSchools.length"
                layout="total, sizes, prev, pager, next, jumper"
                :page-sizes="[6, 12, 24]"
                @size-change="handleSizeChange"
                @current-change="handlePageChange"
              />
            </div>
            
            <el-empty v-else description="未找到符合条件的院校，请调整筛选条件" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { schoolsData, countries, degrees, majors } from '../data/mockData'

const router = useRouter()

const viewMode = ref('grid')
const currentPage = ref(1)
const pageSize = ref(6)

const filters = ref({
  country: '',
  degree: '',
  major: '',
  rankingRange: [1, 200],
  sortBy: 'qsAsc'
})

const rankingMarks = {
  1: 'TOP10',
  50: 'TOP50',
  100: 'TOP100',
  150: 'TOP150',
  200: 'TOP200'
}

const filteredSchools = computed(() => {
  let result = [...schoolsData]
  
  if (filters.value.country) {
    result = result.filter(school => school.country === filters.value.country)
  }
  
  if (filters.value.major) {
    result = result.filter(school => school.majors.includes(filters.value.major))
  }
  
  result = result.filter(school => 
    school.qsRanking >= filters.value.rankingRange[0] && 
    school.qsRanking <= filters.value.rankingRange[1]
  )
  
  switch (filters.value.sortBy) {
    case 'qsAsc':
      result.sort((a, b) => a.qsRanking - b.qsRanking)
      break
    case 'qsDesc':
      result.sort((a, b) => b.qsRanking - a.qsRanking)
      break
    case 'acceptanceAsc':
      result.sort((a, b) => parseFloat(a.acceptanceRate) - parseFloat(b.acceptanceRate))
      break
  }
  
  return result
})

const paginatedSchools = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredSchools.value.slice(start, end)
})

const applyFilters = () => {
  currentPage.value = 1
}

const resetFilters = () => {
  filters.value = {
    country: '',
    degree: '',
    major: '',
    rankingRange: [1, 200],
    sortBy: 'qsAsc'
  }
  currentPage.value = 1
}

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
}

const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToDetail = (id) => {
  router.push(`/schools/${id}`)
}
</script>

<style scoped>
.schools-page {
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

.schools-wrapper {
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

.filter-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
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

.view-toggle {
  display: flex;
  gap: 4px;
}

.schools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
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
  margin-bottom: 16px;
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
  min-width: 0;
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
  padding: 12px 16px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  border-radius: 12px;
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
  color: #666;
}

.school-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.country-tag {
  font-size: 13px;
  padding: 4px 12px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  color: #fff;
  border-radius: 16px;
  font-weight: 500;
}

.school-tags .tag {
  font-size: 12px;
  padding: 4px 12px;
  background: #f5f7fa;
  color: #666;
  border-radius: 16px;
}

.school-stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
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

.school-footer {
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.strengths {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 13px;
}

.strength-label {
  color: #666;
}

.strength-item {
  color: #1890ff;
}

.schools-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.school-list-item {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: space-between;
  gap: 30px;
}

.school-list-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.school-left {
  display: flex;
  gap: 20px;
  flex: 1;
}

.school-logo-large {
  flex-shrink: 0;
}

.school-logo-large .logo-placeholder {
  width: 100px;
  height: 100px;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.country-badge {
  font-size: 13px;
  padding: 4px 12px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  color: #fff;
  border-radius: 16px;
}

.qs-badge {
  font-size: 13px;
  padding: 4px 12px;
  background: rgba(24, 144, 255, 0.1);
  color: #1890ff;
  border-radius: 16px;
  font-weight: 600;
}

.school-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 12px 0;
  font-size: 13px;
  color: #666;
}

.school-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.school-majors {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.major-label {
  font-size: 13px;
  color: #666;
}

.school-majors .major-tag {
  font-size: 12px;
  padding: 4px 10px;
  background: #f5f7fa;
  color: #666;
  border-radius: 12px;
}

.school-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding-left: 30px;
  border-left: 1px solid #f0f0f0;
}

.quick-stats {
  display: flex;
  gap: 30px;
}

.quick-stats .stat {
  text-align: center;
}

.detail-btn {
  border-radius: 20px;
  padding: 10px 24px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}

@media (max-width: 1024px) {
  .schools-grid {
    grid-template-columns: 1fr;
  }
  
  .school-list-item {
    flex-direction: column;
  }
  
  .school-right {
    flex-direction: row;
    padding-left: 0;
    padding-top: 20px;
    border-left: none;
    border-top: 1px solid #f0f0f0;
  }
  
  .quick-stats {
    order: 2;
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
  
  .school-header {
    flex-wrap: wrap;
  }
  
  .school-ranking {
    width: 100%;
    order: 3;
    margin-top: 12px;
  }
  
  .school-left {
    flex-direction: column;
  }
  
  .name-row {
    flex-wrap: wrap;
  }
  
  .school-right {
    flex-direction: column;
    gap: 16px;
  }
  
  .quick-stats {
    width: 100%;
    justify-content: space-around;
  }
}
</style>
