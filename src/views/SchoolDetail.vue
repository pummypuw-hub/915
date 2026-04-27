<template>
  <div class="school-detail-page">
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
            <router-link to="/schools">院校查询</router-link>
          </el-breadcrumb-item>
          <el-breadcrumb-item>{{ school?.name || '院校详情' }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    
    <div class="school-header-section" v-if="school">
      <div class="container">
        <div class="school-header-content">
          <div class="school-basic">
            <div class="school-logo">
              <div class="logo-placeholder">
                <el-icon :size="60"><School /></el-icon>
              </div>
            </div>
            <div class="school-info">
              <div class="name-row">
                <h1 class="school-name">{{ school.name }}</h1>
                <div class="badges">
                  <span class="country-badge">{{ school.country }}</span>
                  <span class="qs-badge">QS {{ school.qsRanking }}</span>
                </div>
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
            </div>
          </div>
          
          <div class="school-stats">
            <div class="stat-card">
              <span class="stat-value">{{ school.tuition }}</span>
              <span class="stat-label">平均学费/年</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ school.acceptanceRate }}</span>
              <span class="stat-label">录取率</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ school.internationalStudentRate }}%</span>
              <span class="stat-label">国际学生占比</span>
            </div>
          </div>
          
          <div class="header-actions">
            <el-button type="primary" size="large" @click="handleConsult">
              <el-icon><Phone /></el-icon>
              免费咨询
            </el-button>
            <el-button size="large" @click="handleEvaluation">
              <el-icon><DataAnalysis /></el-icon>
              申请评估
            </el-button>
            <el-button size="large" plain @click="handleCollect">
              <el-icon><Star /></el-icon>
              收藏院校
            </el-button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="container">
      <div class="detail-wrapper">
        <div class="detail-main">
          <el-tabs v-model="activeTab" class="school-tabs">
            <el-tab-pane label="院校简介" name="overview">
              <div class="tab-content">
                <h3 class="section-title">院校简介</h3>
                <p class="school-desc">{{ school?.description }}</p>
                
                <h3 class="section-title" style="margin-top: 40px;">核心优势</h3>
                <div class="strengths-grid">
                  <div class="strength-item" v-for="(strength, index) in school?.strengths" :key="index">
                    <div class="strength-icon">
                      <el-icon :size="24"><Medal /></el-icon>
                    </div>
                    <span class="strength-text">{{ strength }}</span>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            
            <el-tab-pane label="热门专业" name="majors">
              <div class="tab-content">
                <h3 class="section-title">热门专业</h3>
                <div class="majors-grid">
                  <div class="major-card" v-for="(major, index) in school?.majors" :key="index">
                    <div class="major-icon">
                      <el-icon :size="28"><TrendCharts /></el-icon>
                    </div>
                    <h4 class="major-name">{{ major }}</h4>
                    <p class="major-desc">探索该专业的课程设置、就业前景和申请要求</p>
                    <el-button type="primary" link size="small">
                      了解详情
                      <el-icon><ArrowRight /></el-icon>
                    </el-button>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            
            <el-tab-pane label="申请要求" name="requirements">
              <div class="tab-content">
                <h3 class="section-title">语言成绩要求</h3>
                <div class="requirements-grid">
                  <div class="requirement-card">
                    <div class="req-icon toefl">
                      <el-icon :size="28"><Reading /></el-icon>
                    </div>
                    <h4>托福</h4>
                    <div class="req-score">{{ school?.requirements?.toefl }}</div>
                    <p class="req-desc">建议总分100+，单项不低于22</p>
                  </div>
                  <div class="requirement-card">
                    <div class="req-icon ielts">
                      <el-icon :size="28"><Document /></el-icon>
                    </div>
                    <h4>雅思</h4>
                    <div class="req-score">{{ school?.requirements?.ielts }}</div>
                    <p class="req-desc">建议总分7.0+，单项不低于6.5</p>
                  </div>
                  <div class="requirement-card">
                    <div class="req-icon gpa">
                      <el-icon :size="28"><Trophy /></el-icon>
                    </div>
                    <h4>GPA</h4>
                    <div class="req-score">{{ school?.requirements?.gpa }}</div>
                    <p class="req-desc">建议3.8/4.0或同等水平</p>
                  </div>
                </div>
                
                <h3 class="section-title" style="margin-top: 40px;">申请截止日期</h3>
                <div class="deadlines-section">
                  <div class="deadline-item">
                    <div class="deadline-type">早申 (Early Action)</div>
                    <div class="deadline-date">{{ school?.applicationDeadlines?.earlyAction }}</div>
                  </div>
                  <div class="deadline-item">
                    <div class="deadline-type">常规申请 (Regular Decision)</div>
                    <div class="deadline-date">{{ school?.applicationDeadlines?.regularDecision }}</div>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            
            <el-tab-pane label="申请案例" name="cases">
              <div class="tab-content">
                <h3 class="section-title">成功申请案例</h3>
                <div class="cases-list">
                  <div class="case-item" v-for="caseItem in relatedCases" :key="caseItem.id">
                    <div class="case-header">
                      <div class="student-avatar">
                        <el-icon><User /></el-icon>
                      </div>
                      <div class="student-info">
                        <h4>{{ caseItem.studentName }}</h4>
                        <p>{{ caseItem.background.university }}</p>
                      </div>
                      <div class="case-result">
                        <el-icon><Check /></el-icon>
                        成功录取
                      </div>
                    </div>
                    <div class="case-details">
                      <div class="detail-row">
                        <span class="label">GPA：</span>
                        <span class="value">{{ caseItem.background.gpa }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="label">托福/雅思：</span>
                        <span class="value">{{ caseItem.background.toefl || caseItem.background.ielts }}</span>
                      </div>
                      <div class="detail-row">
                        <span class="label">录取院校：</span>
                        <span class="value highlight">{{ school?.name }}</span>
                      </div>
                    </div>
                    <div class="case-footer">
                      <el-button type="primary" link size="small">
                        查看完整案例
                        <el-icon><ArrowRight /></el-icon>
                      </el-button>
                    </div>
                  </div>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
        
        <div class="detail-sidebar">
          <div class="sidebar-card cta-card">
            <h3 class="sidebar-title">需要帮助申请？</h3>
            <p class="cta-desc">我们的专业顾问团队拥有丰富的{{ school?.country }}留学申请经验</p>
            <div class="quick-stats">
              <div class="stat">
                <span class="num">98%</span>
                <span class="text">申请成功率</span>
              </div>
              <div class="stat">
                <span class="num">10+</span>
                <span class="text">年行业经验</span>
              </div>
            </div>
            <el-button type="primary" block @click="handleConsult">
              <el-icon><Phone /></el-icon>
              免费留学咨询
            </el-button>
            <el-button block @click="handleEvaluation">
              <el-icon><Edit /></el-icon>
              免费申请评估
            </el-button>
          </div>
          
          <div class="sidebar-card">
            <h3 class="sidebar-title">热门院校推荐</h3>
            <div class="related-schools">
              <div 
                v-for="relatedSchool in relatedSchools" 
                :key="relatedSchool.id" 
                class="related-school"
                @click="goToSchool(relatedSchool.id)"
              >
                <div class="rs-logo">
                  <el-icon :size="24"><School /></el-icon>
                </div>
                <div class="rs-info">
                  <h4>{{ relatedSchool.name }}</h4>
                  <p>QS {{ relatedSchool.qsRanking }} · {{ relatedSchool.country }}</p>
                </div>
                <div class="rs-arrow">
                  <el-icon><ArrowRight /></el-icon>
                </div>
              </div>
            </div>
          </div>
          
          <div class="sidebar-card contact-card">
            <h3 class="sidebar-title">联系方式</h3>
            <div class="contact-list">
              <div class="contact-item">
                <div class="contact-icon">
                  <el-icon><Phone /></el-icon>
                </div>
                <div class="contact-info">
                  <span class="label">咨询热线</span>
                  <span class="value">400-888-8888</span>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">
                  <el-icon><ChatDotRound /></el-icon>
                </div>
                <div class="contact-info">
                  <span class="label">微信咨询</span>
                  <span class="value">studyabroad888</span>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">
                  <el-icon><Message /></el-icon>
                </div>
                <div class="contact-info">
                  <span class="label">邮箱咨询</span>
                  <span class="value">contact@studyabroad.com</span>
                </div>
              </div>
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
import { schoolsData, casesData } from '../data/mockData'

const route = useRoute()
const router = useRouter()

const school = ref(null)
const activeTab = ref('overview')

const relatedSchools = computed(() => {
  if (!school.value) return []
  return schoolsData
    .filter(s => s.id !== school.value.id && s.country === school.value.country)
    .slice(0, 4)
})

const relatedCases = computed(() => {
  return casesData.slice(0, 3)
})

onMounted(() => {
  const id = parseInt(route.params.id)
  school.value = schoolsData.find(item => item.id === id)
  
  if (school.value) {
    document.title = `${school.value.name} - 留学咨询网`
  }
})

const handleConsult = () => {
  router.push('/consult')
}

const handleEvaluation = () => {
  router.push('/evaluation')
}

const handleCollect = () => {
  ElMessage.success('收藏成功！')
}

const goToSchool = (id) => {
  router.push(`/schools/${id}`)
}
</script>

<style scoped>
.school-detail-page {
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

.school-header-section {
  background: linear-gradient(135deg, #1890ff 0%, #40a9ff 100%);
  padding: 40px 0;
  color: #fff;
}

.school-header-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.school-basic {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.school-logo {
  flex-shrink: 0;
}

.logo-placeholder {
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.school-info {
  flex: 1;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 8px;
}

.school-name {
  font-size: 32px;
  font-weight: 700;
  margin: 0;
}

.badges {
  display: flex;
  gap: 12px;
}

.country-badge {
  font-size: 14px;
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
}

.qs-badge {
  font-size: 14px;
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 20px;
  font-weight: 600;
}

.school-english {
  font-size: 16px;
  margin: 0 0 12px;
  opacity: 0.9;
}

.school-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  font-size: 14px;
  opacity: 0.9;
}

.school-meta span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.school-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 6px;
}

.stat-label {
  font-size: 13px;
  opacity: 0.8;
}

.header-actions {
  display: flex;
  gap: 16px;
}

.header-actions .el-button {
  border-radius: 24px;
  padding: 12px 28px;
  font-size: 15px;
}

.header-actions .el-button--primary {
  background: #fff;
  color: #1890ff;
  border: none;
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
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.school-tabs :deep(.el-tabs__header) {
  background: #fafafa;
  padding: 0 24px;
  margin: 0;
}

.school-tabs :deep(.el-tabs__nav-wrap::after) {
  display: none;
}

.school-tabs :deep(.el-tabs__item) {
  height: 60px;
  line-height: 60px;
  font-size: 15px;
  padding: 0 24px;
}

.tab-content {
  padding: 30px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 20px;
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

.school-desc {
  font-size: 15px;
  color: #333;
  line-height: 2;
  text-indent: 2em;
}

.strengths-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.strength-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px;
  background: #f5f7fa;
  border-radius: 12px;
  text-align: center;
}

.strength-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.strength-text {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.majors-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.major-card {
  padding: 24px;
  background: #f5f7fa;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
}

.major-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.major-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890ff;
  margin: 0 auto 16px;
}

.major-name {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #1a1a1a;
}

.major-desc {
  font-size: 13px;
  color: #666;
  margin: 0 0 12px;
  line-height: 1.6;
}

.requirements-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.requirement-card {
  padding: 24px;
  background: #f5f7fa;
  border-radius: 12px;
  text-align: center;
}

.req-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.req-icon.toefl {
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(64, 169, 255, 0.1));
  color: #1890ff;
}

.req-icon.ielts {
  background: linear-gradient(135deg, rgba(82, 196, 26, 0.1), rgba(115, 209, 61, 0.1));
  color: #52c41a;
}

.req-icon.gpa {
  background: linear-gradient(135deg, rgba(250, 173, 20, 0.1), rgba(255, 197, 61, 0.1));
  color: #faad14;
}

.requirement-card h4 {
  font-size: 15px;
  margin: 0 0 8px;
  color: #333;
}

.req-score {
  font-size: 28px;
  font-weight: 700;
  color: #1890ff;
  margin-bottom: 8px;
}

.req-desc {
  font-size: 13px;
  color: #666;
  margin: 0;
}

.deadlines-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.deadline-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 12px;
}

.deadline-type {
  font-size: 14px;
  color: #666;
}

.deadline-date {
  font-size: 18px;
  font-weight: 600;
  color: #1890ff;
}

.cases-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.case-item {
  background: #f5f7fa;
  border-radius: 12px;
  padding: 20px;
}

.case-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.student-avatar {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.student-info h4 {
  font-size: 15px;
  margin: 0 0 4px;
  color: #1a1a1a;
}

.student-info p {
  font-size: 13px;
  margin: 0;
  color: #666;
}

.case-result {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #52c41a;
  font-weight: 500;
}

.case-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-row .label {
  font-size: 12px;
  color: #999;
}

.detail-row .value {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.detail-row .value.highlight {
  color: #1890ff;
}

.case-footer {
  display: flex;
  justify-content: flex-end;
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

.cta-card {
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.05), rgba(82, 196, 26, 0.05));
  border: 1px dashed #1890ff;
}

.cta-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 20px;
  line-height: 1.6;
}

.quick-stats {
  display: flex;
  justify-content: space-around;
  padding: 16px 0;
  margin-bottom: 20px;
  border-top: 1px solid rgba(24, 144, 255, 0.1);
  border-bottom: 1px solid rgba(24, 144, 255, 0.1);
}

.quick-stats .stat {
  text-align: center;
}

.quick-stats .num {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: #1890ff;
}

.quick-stats .text {
  font-size: 12px;
  color: #666;
}

.cta-card .el-button {
  margin-bottom: 12px;
}

.cta-card .el-button:last-child {
  margin-bottom: 0;
}

.related-schools {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.related-school {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.related-school:hover {
  background: rgba(24, 144, 255, 0.05);
}

.related-school:hover .rs-arrow {
  color: #1890ff;
}

.rs-logo {
  width: 44px;
  height: 44px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890ff;
  flex-shrink: 0;
}

.rs-info {
  flex: 1;
  min-width: 0;
}

.rs-info h4 {
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 4px;
  color: #1a1a1a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rs-info p {
  font-size: 12px;
  margin: 0;
  color: #666;
}

.rs-arrow {
  color: #999;
  flex-shrink: 0;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.contact-icon {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890ff;
  flex-shrink: 0;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.contact-info .label {
  font-size: 12px;
  color: #999;
}

.contact-info .value {
  font-size: 14px;
  font-weight: 500;
  color: #1a1a1a;
}

@media (max-width: 1024px) {
  .detail-wrapper {
    grid-template-columns: 1fr;
  }
  
  .detail-sidebar {
    order: -1;
  }
  
  .school-header-content {
    flex-direction: column;
  }
  
  .school-stats {
    order: 2;
  }
  
  .header-actions {
    order: 3;
  }
  
  .strengths-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .majors-grid,
  .requirements-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .school-header-section {
    padding: 30px 0;
  }
  
  .school-basic {
    flex-direction: column;
  }
  
  .logo-placeholder {
    width: 80px;
    height: 80px;
  }
  
  .school-name {
    font-size: 24px;
  }
  
  .name-row {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .school-meta {
    gap: 12px;
  }
  
  .school-stats {
    grid-template-columns: 1fr;
  }
  
  .header-actions {
    flex-wrap: wrap;
  }
  
  .strengths-grid,
  .majors-grid,
  .requirements-grid {
    grid-template-columns: 1fr;
  }
  
  .deadlines-section {
    grid-template-columns: 1fr;
  }
  
  .case-details {
    grid-template-columns: 1fr;
  }
}
</style>
