<template>
  <div class="consult-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">在线咨询</h1>
        <p class="page-subtitle">填写下方表单，我们的专业顾问将在24小时内与您联系</p>
      </div>
    </div>
    
    <div class="container">
      <div class="consult-wrapper">
        <div class="consult-main">
          <div class="consult-form-section">
            <h2 class="section-title">咨询表单</h2>
            <p class="section-desc">请仔细填写以下信息，以便我们为您提供更精准的留学咨询服务</p>
            
            <el-form 
              ref="consultFormRef" 
              :model="formData" 
              :rules="formRules"
              label-width="120px"
              class="consult-form"
            >
              <div class="form-section">
                <h3 class="form-section-title">基本信息</h3>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="姓名" prop="name">
                      <el-input v-model="formData.name" placeholder="请输入您的姓名" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="性别" prop="gender">
                      <el-radio-group v-model="formData.gender">
                        <el-radio label="男">男</el-radio>
                        <el-radio label="女">女</el-radio>
                      </el-radio-group>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="手机号码" prop="phone">
                      <el-input v-model="formData.phone" placeholder="请输入手机号码" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="电子邮箱" prop="email">
                      <el-input v-model="formData.email" placeholder="请输入电子邮箱" />
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="所在城市" prop="city">
                      <el-select v-model="formData.city" placeholder="请选择城市" clearable style="width: 100%;">
                        <el-option label="北京" value="北京" />
                        <el-option label="上海" value="上海" />
                        <el-option label="广州" value="广州" />
                        <el-option label="深圳" value="深圳" />
                        <el-option label="杭州" value="杭州" />
                        <el-option label="南京" value="南京" />
                        <el-option label="成都" value="成都" />
                        <el-option label="武汉" value="武汉" />
                        <el-option label="西安" value="西安" />
                        <el-option label="其他" value="其他" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="方便联系时间" prop="contactTime">
                      <el-select v-model="formData.contactTime" placeholder="请选择方便的联系时间" clearable style="width: 100%;">
                        <el-option label="工作日上午(9:00-12:00)" value="morning" />
                        <el-option label="工作日下午(14:00-18:00)" value="afternoon" />
                        <el-option label="工作日晚上(19:00-21:00)" value="evening" />
                        <el-option label="周末全天" value="weekend" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              
              <div class="form-section">
                <h3 class="form-section-title">学业背景</h3>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="当前学历" prop="currentDegree">
                      <el-select v-model="formData.currentDegree" placeholder="请选择当前学历" style="width: 100%;">
                        <el-option label="高中在读" value="high_school" />
                        <el-option label="高中毕业" value="high_school_grad" />
                        <el-option label="本科在读" value="undergraduate" />
                        <el-option label="本科毕业" value="undergraduate_grad" />
                        <el-option label="硕士在读" value="graduate" />
                        <el-option label="硕士毕业" value="graduate_grad" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="申请学历" prop="targetDegree">
                      <el-select v-model="formData.targetDegree" placeholder="请选择申请学历" style="width: 100%;">
                        <el-option label="本科" value="bachelor" />
                        <el-option label="硕士" value="master" />
                        <el-option label="博士" value="phd" />
                        <el-option label="预科" value="foundation" />
                        <el-option label="语言课程" value="language" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="就读院校" prop="university">
                      <el-input v-model="formData.university" placeholder="请输入就读院校名称" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="所学专业" prop="major">
                      <el-input v-model="formData.major" placeholder="请输入所学专业" />
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="8">
                    <el-form-item label="GPA成绩" prop="gpa">
                      <el-input v-model="formData.gpa" placeholder="例如: 3.8">
                        <template #append>
                          <span>/4.0</span>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="托福成绩" prop="toefl">
                      <el-input v-model="formData.toefl" placeholder="如有请填写">
                        <template #append>
                          <span>/120</span>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="雅思成绩" prop="ielts">
                      <el-input v-model="formData.ielts" placeholder="如有请填写">
                        <template #append>
                          <span>/9.0</span>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              
              <div class="form-section">
                <h3 class="form-section-title">留学意向</h3>
                
                <el-row :gutter="24">
                  <el-col :span="24">
                    <el-form-item label="目标国家" prop="countries">
                      <el-select
                        v-model="formData.countries"
                        multiple
                        collapse-tags
                        collapse-tags-tooltip
                        placeholder="请选择目标国家（可多选）"
                        style="width: 100%;"
                      >
                        <el-option v-for="country in countries" :key="country" :label="country" :value="country" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="意向专业" prop="targetMajor">
                      <el-select
                        v-model="formData.targetMajor"
                        multiple
                        collapse-tags
                        collapse-tags-tooltip
                        filterable
                        placeholder="请选择意向专业（可多选）"
                        style="width: 100%;"
                      >
                        <el-option v-for="major in majorsList" :key="major" :label="major" :value="major" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="入学时间" prop="startTime">
                      <el-select v-model="formData.startTime" placeholder="请选择入学时间" style="width: 100%;">
                        <el-option label="2024年秋季" value="2024_fall" />
                        <el-option label="2025年春季" value="2025_spring" />
                        <el-option label="2025年秋季" value="2025_fall" />
                        <el-option label="尚未确定" value="no" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="预算范围" prop="budget">
                      <el-select v-model="formData.budget" placeholder="请选择预算范围" style="width: 100%;">
                        <el-option label="10-20万/年" value="low" />
                        <el-option label="20-30万/年" value="medium" />
                        <el-option label="30-50万/年" value="high" />
                        <el-option label="50万以上/年" value="very_high" />
                        <el-option label="暂无明确预算" value="no" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="咨询类型" prop="consultType">
                      <el-select v-model="formData.consultType" placeholder="请选择咨询类型" style="width: 100%;">
                        <el-option label="整体留学规划" value="planning" />
                        <el-option label="选校咨询" value="school" />
                        <el-option label="专业选择" value="major" />
                        <el-option label="文书写作" value="essay" />
                        <el-option label="签证咨询" value="visa" />
                        <el-option label="其他" value="other" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="24">
                    <el-form-item label="咨询问题">
                      <el-input
                        v-model="formData.questions"
                        type="textarea"
                        :rows="5"
                        placeholder="请详细描述您的留学疑问或需求，以便我们的顾问为您提供更专业的解答"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
              
              <div class="form-agreement">
                <el-checkbox v-model="agreed">
                  我已阅读并同意<a href="#">《服务条款》</a>和<a href="#">《隐私政策》</a>，同意接收留学相关资讯推送
                </el-checkbox>
              </div>
              
              <div class="form-actions">
                <el-button type="primary" size="large" :loading="submitting" @click="submitForm">
                  <el-icon><Check /></el-icon>
                  提交咨询申请
                </el-button>
                <el-button size="large" @click="resetForm">
                  <el-icon><Refresh /></el-icon>
                  重置表单
                </el-button>
              </div>
            </el-form>
          </div>
        </div>
        
        <div class="consult-sidebar">
          <div class="sidebar-card contact-card">
            <h3 class="sidebar-title">联系方式</h3>
            <div class="contact-info">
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
              <div class="contact-item">
                <div class="contact-icon">
                  <el-icon><Location /></el-icon>
                </div>
                <div class="contact-text">
                  <span class="label">公司地址</span>
                  <span class="value">北京市朝阳区建国路88号</span>
                </div>
              </div>
            </div>
            
            <div class="work-hours">
              <h4>工作时间</h4>
              <p>周一至周五: 9:00 - 18:00</p>
              <p>周末: 10:00 - 17:00</p>
            </div>
          </div>
          
          <div class="sidebar-card qrcode-card">
            <h3 class="sidebar-title">扫码咨询</h3>
            <div class="qrcode-section">
              <div class="qrcode-item">
                <div class="qrcode-placeholder">
                  <el-icon :size="60"><QRCode /></el-icon>
                </div>
                <p>微信公众号</p>
              </div>
              <div class="qrcode-item">
                <div class="qrcode-placeholder">
                  <el-icon :size="60"><ChatDotRound /></el-icon>
                </div>
                <p>顾问微信</p>
              </div>
            </div>
          </div>
          
          <div class="sidebar-card service-card">
            <h3 class="sidebar-title">我们的服务</h3>
            <div class="service-list">
              <div class="service-item">
                <div class="service-icon">
                  <el-icon><School /></el-icon>
                </div>
                <div class="service-info">
                  <h4>选校规划</h4>
                  <p>根据背景匹配最优院校</p>
                </div>
              </div>
              <div class="service-item">
                <div class="service-icon">
                  <el-icon><Document /></el-icon>
                </div>
                <div class="service-info">
                  <h4>文书写作</h4>
                  <p>专业团队打造优质文书</p>
                </div>
              </div>
              <div class="service-item">
                <div class="service-icon">
                  <el-icon><DocumentCopy /></el-icon>
                </div>
                <div class="service-info">
                  <h4>申请指导</h4>
                  <p>全程跟踪申请进度</p>
                </div>
              </div>
              <div class="service-item">
                <div class="service-icon">
                  <el-icon><Ticket /></el-icon>
                </div>
                <div class="service-info">
                  <h4>签证服务</h4>
                  <p>签证材料准备与面签辅导</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="sidebar-card stats-card">
            <h3 class="sidebar-title">服务数据</h3>
            <div class="stats-grid">
              <div class="stat-item">
                <span class="num">10,000+</span>
                <span class="text">成功案例</span>
              </div>
              <div class="stat-item">
                <span class="num">98%</span>
                <span class="text">申请成功率</span>
              </div>
              <div class="stat-item">
                <span class="num">500+</span>
                <span class="text">合作院校</span>
              </div>
              <div class="stat-item">
                <span class="num">24h</span>
                <span class="text">响应时间</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <el-dialog
      v-model="showSuccess"
      title="提交成功"
      width="450px"
      :show-close="false"
      :close-on-click-modal="false"
    >
      <div class="success-content">
        <div class="success-icon">
          <el-icon :size="80"><CircleCheck /></el-icon>
        </div>
        <h3 class="success-title">咨询申请提交成功！</h3>
        <p class="success-desc">我们的专业顾问将在24小时内与您取得联系，请保持手机畅通</p>
        <div class="success-info">
          <p><span>姓名：</span>{{ formData.name }}</p>
          <p><span>电话：</span>{{ formData.phone }}</p>
          <p><span>咨询类型：</span>{{ consultTypeText }}</p>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="handleSuccessClose">
          我知道了
        </el-button>
        <el-button @click="goHome">
          返回首页
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { countries, majors } from '../data/mockData'

const router = useRouter()

const consultFormRef = ref(null)
const submitting = ref(false)
const agreed = ref(false)
const showSuccess = ref(false)

const majorsList = majors

const formData = reactive({
  name: '',
  gender: '',
  phone: '',
  email: '',
  city: '',
  contactTime: '',
  currentDegree: '',
  targetDegree: '',
  university: '',
  major: '',
  gpa: '',
  toefl: '',
  ielts: '',
  countries: [],
  targetMajor: [],
  startTime: '',
  budget: '',
  consultType: '',
  questions: ''
})

const formRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号码', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入电子邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  currentDegree: [{ required: true, message: '请选择当前学历', trigger: 'change' }],
  targetDegree: [{ required: true, message: '请选择申请学历', trigger: 'change' }],
  countries: [{ required: true, type: 'array', message: '请至少选择一个目标国家', trigger: 'change' }]
}

const consultTypeText = computed(() => {
  const typeMap = {
    planning: '整体留学规划',
    school: '选校咨询',
    major: '专业选择',
    essay: '文书写作',
    visa: '签证咨询',
    other: '其他'
  }
  return typeMap[formData.consultType] || '未选择'
})

const submitForm = async () => {
  if (!agreed.value) {
    ElMessage.warning('请先阅读并同意服务条款和隐私政策')
    return
  }
  
  if (!consultFormRef.value) return
  
  await consultFormRef.value.validate((valid) => {
    if (valid) {
      submitting.value = true
      
      setTimeout(() => {
        submitting.value = false
        showSuccess.value = true
      }, 1500)
    }
  })
}

const resetForm = () => {
  if (consultFormRef.value) {
    consultFormRef.value.resetFields()
  }
  agreed.value = false
}

const handleSuccessClose = () => {
  showSuccess.value = false
  resetForm()
}

const goHome = () => {
  showSuccess.value = false
  resetForm()
  router.push('/')
}
</script>

<style scoped>
.consult-page {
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

.consult-wrapper {
  padding: 30px 0;
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 30px;
}

.consult-main {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.consult-form-section {
  padding: 30px;
}

.section-title {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #1a1a1a;
}

.section-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.form-section {
  margin-bottom: 30px;
  padding-bottom: 30px;
  border-bottom: 1px solid #f0f0f0;
}

.form-section:last-of-type {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.form-section-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 20px;
  color: #1a1a1a;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-section-title::before {
  content: '';
  width: 4px;
  height: 16px;
  background: linear-gradient(180deg, #1890ff, #52c41a);
  border-radius: 2px;
}

.consult-form :deep(.el-form-item__label) {
  font-weight: 500;
}

.form-agreement {
  margin: 30px 0;
  padding: 16px;
  background: #fafafa;
  border-radius: 8px;
}

.form-agreement a {
  color: #1890ff;
}

.form-actions {
  display: flex;
  gap: 20px;
}

.form-actions .el-button {
  border-radius: 24px;
  padding: 14px 40px;
  font-size: 16px;
}

.consult-sidebar {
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

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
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

.work-hours {
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
}

.work-hours h4 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 10px;
  color: #333;
}

.work-hours p {
  font-size: 13px;
  color: #666;
  margin: 0 0 6px;
}

.work-hours p:last-child {
  margin-bottom: 0;
}

.qrcode-section {
  display: flex;
  justify-content: space-around;
}

.qrcode-item {
  text-align: center;
}

.qrcode-placeholder {
  width: 100px;
  height: 100px;
  background: #f5f7fa;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  margin-bottom: 12px;
  border: 2px dashed #ddd;
}

.qrcode-item p {
  font-size: 13px;
  color: #666;
  margin: 0;
}

.service-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.service-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.service-item:hover {
  background: rgba(24, 144, 255, 0.05);
}

.service-icon {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.service-info h4 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 4px;
  color: #1a1a1a;
}

.service-info p {
  font-size: 12px;
  color: #666;
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.stats-grid .stat-item {
  text-align: center;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
}

.stats-grid .num {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: #1890ff;
  margin-bottom: 4px;
}

.stats-grid .text {
  font-size: 12px;
  color: #666;
}

.success-content {
  text-align: center;
  padding: 20px 0;
}

.success-icon {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, rgba(82, 196, 26, 0.1), rgba(115, 209, 61, 0.1));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: #52c41a;
}

.success-title {
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 12px;
  color: #1a1a1a;
}

.success-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 20px;
}

.success-info {
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
  text-align: left;
}

.success-info p {
  font-size: 14px;
  color: #333;
  margin: 0 0 8px;
}

.success-info p:last-child {
  margin-bottom: 0;
}

.success-info span {
  color: #666;
}

@media (max-width: 1024px) {
  .consult-wrapper {
    grid-template-columns: 1fr;
  }
  
  .consult-sidebar {
    order: -1;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 40px 0;
  }
  
  .page-title {
    font-size: 28px;
  }
  
  .consult-form-section {
    padding: 20px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .qrcode-section {
    flex-direction: column;
    gap: 20px;
  }
}
</style>
