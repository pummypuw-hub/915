<template>
  <div class="case-detail-page">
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
            <router-link to="/cases">成功案例</router-link>
          </el-breadcrumb-item>
          <el-breadcrumb-item>{{ caseData?.title || '案例详情' }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    
    <div class="container">
      <div class="detail-wrapper">
        <div class="detail-main" v-if="caseData">
          <div class="case-header">
            <div class="case-tags">
              <span class="case-tag" v-for="tag in caseData.tags" :key="tag">
                {{ tag }}
              </span>
            </div>
            <h1 class="case-title">{{ caseData.title }}</h1>
            <div class="case-meta">
              <span class="meta-item">
                <el-icon><User /></el-icon>
                {{ caseData.studentName }}
              </span>
              <span class="meta-item">
                <el-icon><View /></el-icon>
                {{ caseData.views }} 阅读
              </span>
              <span class="meta-item">
                <el-icon><Calendar /></el-icon>
                {{ caseData.date }}
              </span>
            </div>
          </div>
          
          <div class="case-result">
            <div class="result-icon">
              <el-icon :size="48"><CircleCheck /></el-icon>
            </div>
            <div class="result-info">
              <span class="result-label">最终录取院校</span>
              <h2 class="result-school">{{ caseData.result.finalChoice }}</h2>
            </div>
            <div class="result-stats">
              <div class="stat">
                <span class="num">{{ caseData.result.admits.length }}</span>
                <span class="text">录取院校</span>
              </div>
              <div class="stat">
                <span class="num">{{ caseData.result.rejects.length }}</span>
                <span class="text">拒信</span>
              </div>
            </div>
          </div>
          
          <div class="section-block">
            <h3 class="section-title">学生背景</h3>
            <div class="background-grid">
              <div class="background-item">
                <span class="label">就读院校</span>
                <span class="value">{{ caseData.background.university }}</span>
              </div>
              <div class="background-item">
                <span class="label">所学专业</span>
                <span class="value">{{ caseData.background.major }}</span>
              </div>
              <div class="background-item">
                <span class="label">GPA成绩</span>
                <span class="value highlight">{{ caseData.background.gpa }}</span>
              </div>
              <div class="background-item">
                <span class="label">语言成绩</span>
                <span class="value highlight">{{ caseData.background.toefl || caseData.background.ielts || '无' }}</span>
              </div>
              <div class="background-item full">
                <span class="label">相关经历</span>
                <div class="experiences">
                  <span class="exp-item" v-for="(exp, index) in caseData.background.internships || caseData.background.research || []" :key="index">
                    <el-icon><Check /></el-icon>
                    {{ exp }}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="section-block">
            <h3 class="section-title">申请院校</h3>
            <div class="schools-result">
              <div class="result-group admits">
                <h4 class="group-title">
                  <span class="icon success"><el-icon><CircleCheck /></el-icon></span>
                  录取院校
                </h4>
                <div class="school-list">
                  <div class="school-item" v-for="school in caseData.result.admits" :key="school">
                    <div class="school-badge success">录取</div>
                    <span class="school-name">{{ school }}</span>
                  </div>
                </div>
              </div>
              <div class="result-group rejects" v-if="caseData.result.rejects.length > 0">
                <h4 class="group-title">
                  <span class="icon reject"><el-icon><Close /></el-icon></span>
                  拒信院校
                </h4>
                <div class="school-list">
                  <div class="school-item" v-for="school in caseData.result.rejects" :key="school">
                    <div class="school-badge reject">拒信</div>
                    <span class="school-name">{{ school }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="section-block">
            <h3 class="section-title">申请亮点</h3>
            <div class="highlights-list">
              <div class="highlight-item" v-for="(highlight, index) in caseData.applicationHighlights" :key="index">
                <div class="highlight-num">{{ index + 1 }}</div>
                <div class="highlight-content">
                  <p>{{ highlight }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="section-block">
            <h3 class="section-title">顾问点评</h3>
            <div class="expert-comments">
              <div class="expert-avatar">
                <el-icon :size="40"><User /></el-icon>
              </div>
              <div class="expert-info">
                <span class="expert-name">资深留学顾问</span>
                <span class="expert-role">专业申请规划师 | 10年行业经验</span>
              </div>
              <div class="comments-content">
                <p>{{ caseData.expertComments }}</p>
              </div>
            </div>
          </div>
          
          <div class="case-actions">
            <el-button type="primary" size="large" @click="goToConsult">
              <el-icon><Phone /></el-icon>
              获取同款方案
            </el-button>
            <el-button size="large" @click="goToEvaluation">
              <el-icon><DataAnalysis /></el-icon>
              免费评估
            </el-button>
            <el-button size="large" plain @click="handleCollect">
              <el-icon><Star /></el-icon>
              收藏案例
            </el-button>
            <el-button size="large" plain @click="shareCase">
              <el-icon><Share /></el-icon>
              分享案例
            </el-button>
          </div>
          
          <div class="related-cases">
            <h3 class="section-title">相关案例推荐</h3>
            <div class="related-grid">
              <div 
                v-for="relatedCase in relatedCases" 
                :key="relatedCase.id" 
                class="related-item"
                @click="goToCase(relatedCase.id)"
              >
                <div class="related-image">
                  <img :src="relatedCase.image" :alt="relatedCase.title" />
                </div>
                <div class="related-info">
                  <h4 class="related-title">{{ relatedCase.title }}</h4>
                  <div class="related-meta">
                    <span>{{ relatedCase.studentName }}</span>
                    <span>{{ relatedCase.result.finalChoice }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="detail-sidebar">
          <div class="sidebar-card cta-card">
            <div class="cta-icon">
              <el-icon :size="48"><CustomerService /></el-icon>
            </div>
            <h3 class="sidebar-title">想获得同款offer？</h3>
            <p class="cta-desc">我们的专业顾问拥有丰富的申请经验，可根据您的背景定制专属申请方案</p>
            <el-button type="primary" block size="large" @click="goToConsult">
              <el-icon><Phone /></el-icon>
              免费留学咨询
            </el-button>
            <el-button block size="large" @click="goToEvaluation">
              <el-icon><Edit /></el-icon>
              免费申请评估
            </el-button>
          </div>
          
          <div class="sidebar-card">
            <h3 class="sidebar-title">联系方式</h3>
            <div class="contact-list">
              <div class="contact-item">
                <div class="contact-icon">
                  <el-icon><Phone /></el-icon>
                </div>
                <div class="contact-text">
                  <span class="label">咨询热线</span>
                  <span class="value">400-888-8888</span>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">
                  <el-icon><ChatDotRound /></el-icon>
                </div>
                <div class="contact-text">
                  <span class="label">微信咨询</span>
                  <span class="value">studyabroad888</span>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">
                  <el-icon><Message /></el-icon>
                </div>
                <div class="contact-text">
                  <span class="label">邮箱咨询</span>
                  <span class="value">contact@studyabroad.com</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="sidebar-card">
            <h3 class="sidebar-title">热门案例标签</h3>
            <div class="tag-cloud">
              <span class="cloud-tag" v-for="tag in popularTags" :key="tag" @click="filterByTag(tag)">
                {{ tag }}
              </span>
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
import { casesData } from '../data/mockData'

const route = useRoute()
const router = useRouter()

const caseData = ref(null)

const popularTags = ['低GPA逆袭', '跨专业申请', '藤校/G5', '全奖录取', '双非逆袭', '商科', '理工科', '艺术设计']

const relatedCases = computed(() => {
  if (!caseData.value) return []
  return casesData
    .filter(c => c.id !== caseData.value.id)
    .filter(c => 
      c.tags.some(tag => caseData.value.tags.includes(tag))
    )
    .slice(0, 3)
})

onMounted(() => {
  const id = parseInt(route.params.id)
  caseData.value = casesData.find(item => item.id === id)
  
  if (caseData.value) {
    document.title = `${caseData.value.title} - 留学咨询网`
  }
})

const goToConsult = () => {
  router.push('/consult')
}

const goToEvaluation = () => {
  router.push('/evaluation')
}

const goToCase = (id) => {
  router.push(`/cases/${id}`)
}

const handleCollect = () => {
  ElMessage.success('收藏成功！')
}

const shareCase = () => {
  ElMessage.info('分享链接已复制到剪贴板')
}

const filterByTag = (tag) => {
  router.push('/cases')
}
</script>

<style scoped>
.case-detail-page {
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

.case-header {
  margin-bottom: 30px;
  padding-bottom: 30px;
  border-bottom: 1px solid #f0f0f0;
}

.case-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.case-tag {
  font-size: 13px;
  padding: 6px 14px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  color: #1890ff;
  border-radius: 20px;
  font-weight: 500;
}

.case-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 16px;
  color: #1a1a1a;
  line-height: 1.4;
}

.case-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 14px;
  color: #999;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.case-result {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 24px;
  background: linear-gradient(135deg, rgba(82, 196, 26, 0.05), rgba(115, 209, 61, 0.05));
  border: 1px solid rgba(82, 196, 26, 0.2);
  border-radius: 12px;
  margin-bottom: 30px;
}

.result-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(82, 196, 26, 0.1), rgba(115, 209, 61, 0.1));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #52c41a;
  flex-shrink: 0;
}

.result-info {
  flex: 1;
}

.result-label {
  display: block;
  font-size: 13px;
  color: #666;
  margin-bottom: 6px;
}

.result-school {
  font-size: 24px;
  font-weight: 700;
  color: #52c41a;
  margin: 0;
}

.result-stats {
  display: flex;
  gap: 30px;
}

.result-stats .stat {
  text-align: center;
}

.result-stats .num {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
}

.result-stats .text {
  font-size: 13px;
  color: #666;
}

.section-block {
  margin-bottom: 30px;
}

.section-title {
  font-size: 18px;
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
  height: 18px;
  background: linear-gradient(180deg, #1890ff, #52c41a);
  border-radius: 2px;
}

.background-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  background: #f5f7fa;
  border-radius: 12px;
  padding: 24px;
}

.background-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.background-item.full {
  grid-column: 1 / -1;
}

.background-item .label {
  font-size: 13px;
  color: #666;
}

.background-item .value {
  font-size: 15px;
  font-weight: 500;
  color: #1a1a1a;
}

.background-item .value.highlight {
  color: #1890ff;
  font-size: 16px;
}

.experiences {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.exp-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #333;
}

.exp-item .el-icon {
  color: #52c41a;
}

.schools-result {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.result-group {
  background: #f5f7fa;
  border-radius: 12px;
  padding: 20px;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e8e8e8;
}

.group-title .icon {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.group-title .icon.success {
  background: rgba(82, 196, 26, 0.1);
  color: #52c41a;
}

.group-title .icon.reject {
  background: rgba(245, 108, 108, 0.1);
  color: #f56c6c;
}

.school-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.school-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #fff;
  border-radius: 8px;
}

.school-badge {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 12px;
  font-weight: 500;
  flex-shrink: 0;
}

.school-badge.success {
  background: rgba(82, 196, 26, 0.1);
  color: #52c41a;
}

.school-badge.reject {
  background: rgba(245, 108, 108, 0.1);
  color: #f56c6c;
}

.school-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.highlights-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.highlight-item {
  display: flex;
  gap: 16px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 12px;
}

.highlight-num {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}

.highlight-content p {
  margin: 0;
  font-size: 14px;
  color: #333;
  line-height: 1.8;
}

.expert-comments {
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.03), rgba(82, 196, 26, 0.03));
  border: 1px solid rgba(24, 144, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
}

.expert-avatar {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  float: left;
  margin-right: 16px;
  margin-bottom: 16px;
}

.expert-info {
  margin-bottom: 16px;
  overflow: hidden;
}

.expert-name {
  display: block;
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 4px;
}

.expert-role {
  font-size: 13px;
  color: #666;
}

.comments-content {
  clear: both;
}

.comments-content p {
  font-size: 14px;
  color: #333;
  line-height: 2;
  margin: 0;
  text-indent: 2em;
}

.case-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #f0f0f0;
}

.case-actions .el-button {
  border-radius: 24px;
  padding: 12px 28px;
}

.related-cases {
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #f0f0f0;
}

.related-grid {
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
  margin: 0 0 8px;
  color: #1a1a1a;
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

.cta-card .el-button {
  margin-bottom: 12px;
}

.cta-card .el-button:last-child {
  margin-bottom: 0;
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

.contact-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.contact-text .label {
  font-size: 12px;
  color: #999;
}

.contact-text .value {
  font-size: 14px;
  font-weight: 500;
  color: #1a1a1a;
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
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cloud-tag:hover {
  background: linear-gradient(135deg, #1890ff, #52c41a);
  color: #fff;
}

@media (max-width: 1024px) {
  .detail-wrapper {
    grid-template-columns: 1fr;
  }
  
  .detail-sidebar {
    order: -1;
  }
  
  .schools-result {
    grid-template-columns: 1fr;
  }
  
  .related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .detail-main {
    padding: 20px;
  }
  
  .case-title {
    font-size: 22px;
  }
  
  .case-result {
    flex-direction: column;
    text-align: center;
  }
  
  .background-grid {
    grid-template-columns: 1fr;
  }
  
  .highlight-item {
    flex-direction: column;
  }
  
  .case-actions {
    flex-direction: column;
  }
  
  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
