<template>
  <div class="evaluation-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">免费申请评估</h1>
        <p class="page-subtitle">填写您的背景信息，获取专业的留学申请评估与建议</p>
      </div>
    </div>
    
    <div class="container">
      <div class="evaluation-wrapper">
        <div class="progress-section" v-if="!showResult">
          <el-steps :active="currentStep" align-center>
            <el-step title="基本信息" :icon="User" />
            <el-step title="学业背景" :icon="Reading" />
            <el-step title="语言成绩" :icon="Document" />
            <el-step title="意向信息" :icon="Location" />
            <el-step title="获取评估" :icon="Medal" />
          </el-steps>
        </div>
        
        <div class="evaluation-content">
          <div class="evaluation-main" v-if="!showResult">
            <div class="step-content" v-show="currentStep === 0">
              <h2 class="step-title">基本信息</h2>
              <p class="step-desc">请填写您的基本联系方式，方便我们与您取得联系</p>
              
              <el-form 
                ref="basicFormRef" 
                :model="formData.basic" 
                :rules="basicRules"
                label-width="100px"
                class="evaluation-form"
              >
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="姓名" prop="name">
                      <el-input v-model="formData.basic.name" placeholder="请输入您的姓名" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="性别" prop="gender">
                      <el-radio-group v-model="formData.basic.gender">
                        <el-radio label="男">男</el-radio>
                        <el-radio label="女">女</el-radio>
                      </el-radio-group>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="手机号码" prop="phone">
                      <el-input v-model="formData.basic.phone" placeholder="请输入手机号码" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="电子邮箱" prop="email">
                      <el-input v-model="formData.basic.email" placeholder="请输入电子邮箱" />
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="所在城市" prop="city">
                      <el-select v-model="formData.basic.city" placeholder="请选择城市" clearable style="width: 100%;">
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
                    <el-form-item label="联系时间" prop="contactTime">
                      <el-select v-model="formData.basic.contactTime" placeholder="请选择方便的联系时间" clearable style="width: 100%;">
                        <el-option label="工作日上午(9:00-12:00)" value="morning" />
                        <el-option label="工作日下午(14:00-18:00)" value="afternoon" />
                        <el-option label="工作日晚上(19:00-21:00)" value="evening" />
                        <el-option label="周末全天" value="weekend" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
            
            <div class="step-content" v-show="currentStep === 1">
              <h2 class="step-title">学业背景</h2>
              <p class="step-desc">请填写您的学业背景信息，这将帮助我们更准确地评估您的申请竞争力</p>
              
              <el-form 
                ref="academicFormRef" 
                :model="formData.academic" 
                :rules="academicRules"
                label-width="120px"
                class="evaluation-form"
              >
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="当前学历" prop="currentDegree">
                      <el-select v-model="formData.academic.currentDegree" placeholder="请选择当前学历" style="width: 100%;">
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
                      <el-select v-model="formData.academic.targetDegree" placeholder="请选择申请学历" style="width: 100%;">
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
                      <el-input v-model="formData.academic.university" placeholder="请输入就读院校名称" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="所学专业" prop="major">
                      <el-input v-model="formData.academic.major" placeholder="请输入所学专业" />
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="8">
                    <el-form-item label="GPA成绩" prop="gpa">
                      <el-input v-model="formData.academic.gpa" placeholder="例如: 3.8/4.0">
                        <template #append>
                          <span>/4.0</span>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="毕业年份" prop="gradYear">
                      <el-select v-model="formData.academic.gradYear" placeholder="请选择毕业年份" style="width: 100%;">
                        <el-option v-for="year in years" :key="year" :label="year" :value="year" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="院校类型" prop="schoolType">
                      <el-radio-group v-model="formData.academic.schoolType">
                        <el-radio label="985">985</el-radio>
                        <el-radio label="211">211</el-radio>
                        <el-radio label="双非">双非</el-radio>
                      </el-radio-group>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="24">
                    <el-form-item label="相关经历" prop="experiences">
                      <el-input
                        v-model="formData.academic.experiences"
                        type="textarea"
                        :rows="4"
                        placeholder="请描述您的相关经历，如实习、科研、竞赛等（选填）"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
            
            <div class="step-content" v-show="currentStep === 2">
              <h2 class="step-title">语言成绩</h2>
              <p class="step-desc">请填写您的语言成绩，如尚未参加考试可暂不填写</p>
              
              <el-form 
                ref="languageFormRef" 
                :model="formData.language" 
                :rules="languageRules"
                label-width="120px"
                class="evaluation-form"
              >
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="托福成绩">
                      <el-row :gutter="12">
                        <el-col :span="12">
                          <el-input v-model="formData.language.toefl" placeholder="总分">
                            <template #append>
                              <span>/120</span>
                            </template>
                          </el-input>
                        </el-col>
                        <el-col :span="6">
                          <el-select v-model="formData.language.toeflStatus" placeholder="状态" clearable>
                            <el-option label="已取得" value="got" />
                            <el-option label="备考中" value="preparing" />
                            <el-option label="未考" value="no" />
                          </el-select>
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="雅思成绩">
                      <el-row :gutter="12">
                        <el-col :span="12">
                          <el-input v-model="formData.language.ielts" placeholder="总分">
                            <template #append>
                              <span>/9.0</span>
                            </template>
                          </el-input>
                        </el-col>
                        <el-col :span="6">
                          <el-select v-model="formData.language.ieltsStatus" placeholder="状态" clearable>
                            <el-option label="已取得" value="got" />
                            <el-option label="备考中" value="preparing" />
                            <el-option label="未考" value="no" />
                          </el-select>
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="GRE成绩">
                      <el-input v-model="formData.language.gre" placeholder="例如: 325+3.5">
                        <template #append>
                          <el-select v-model="formData.language.greStatus" placeholder="状态" clearable>
                            <el-option label="已取得" value="got" />
                            <el-option label="备考中" value="preparing" />
                            <el-option label="未考" value="no" />
                          </el-select>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="GMAT成绩">
                      <el-input v-model="formData.language.gmat" placeholder="例如: 700">
                        <template #append>
                          <el-select v-model="formData.language.gmatStatus" placeholder="状态" clearable>
                            <el-option label="已取得" value="got" />
                            <el-option label="备考中" value="preparing" />
                            <el-option label="未考" value="no" />
                          </el-select>
                        </template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="24">
                    <el-form-item label="其他语言">
                      <el-input
                        v-model="formData.language.other"
                        type="textarea"
                        :rows="2"
                        placeholder="其他语言成绩说明（如日语、韩语、德语等）"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
            
            <div class="step-content" v-show="currentStep === 3">
              <h2 class="step-title">意向信息</h2>
              <p class="step-desc">请填写您的留学意向，帮助我们为您推荐最适合的院校和专业</p>
              
              <el-form 
                ref="intentionFormRef" 
                :model="formData.intention" 
                :rules="intentionRules"
                label-width="120px"
                class="evaluation-form"
              >
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="目标国家" prop="countries">
                      <el-select
                        v-model="formData.intention.countries"
                        multiple
                        collapse-tags
                        collapse-tags-tooltip
                        placeholder="请选择目标国家"
                        style="width: 100%;"
                      >
                        <el-option v-for="country in countries" :key="country" :label="country" :value="country" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="意向专业" prop="majors">
                      <el-select
                        v-model="formData.intention.majors"
                        multiple
                        collapse-tags
                        collapse-tags-tooltip
                        filterable
                        placeholder="请选择意向专业"
                        style="width: 100%;"
                      >
                        <el-option v-for="major in majorsList" :key="major" :label="major" :value="major" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="12">
                    <el-form-item label="预算范围" prop="budget">
                      <el-select v-model="formData.intention.budget" placeholder="请选择预算范围" style="width: 100%;">
                        <el-option label="10-20万/年" value="low" />
                        <el-option label="20-30万/年" value="medium" />
                        <el-option label="30-50万/年" value="high" />
                        <el-option label="50万以上/年" value="very_high" />
                        <el-option label="暂无明确预算" value="no" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="入学时间" prop="startTime">
                      <el-select v-model="formData.intention.startTime" placeholder="请选择入学时间" style="width: 100%;">
                        <el-option label="2024年秋季" value="2024_fall" />
                        <el-option label="2025年春季" value="2025_spring" />
                        <el-option label="2025年秋季" value="2025_fall" />
                        <el-option label="尚未确定" value="no" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                
                <el-row :gutter="24">
                  <el-col :span="24">
                    <el-form-item label="其他需求">
                      <el-input
                        v-model="formData.intention.otherRequirements"
                        type="textarea"
                        :rows="4"
                        placeholder="请描述您的其他需求或疑问，如奖学金申请、移民规划等"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
            
            <div class="step-content" v-show="currentStep === 4">
              <h2 class="step-title">信息确认</h2>
              <p class="step-desc">请确认您填写的信息无误，提交后我们的顾问将在24小时内与您联系</p>
              
              <div class="summary-section">
                <div class="summary-block">
                  <h3 class="summary-title">基本信息</h3>
                  <div class="summary-grid">
                    <div class="summary-item">
                      <span class="label">姓名：</span>
                      <span class="value">{{ formData.basic.name || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">性别：</span>
                      <span class="value">{{ formData.basic.gender || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">手机号：</span>
                      <span class="value">{{ formData.basic.phone || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">邮箱：</span>
                      <span class="value">{{ formData.basic.email || '未填写' }}</span>
                    </div>
                  </div>
                </div>
                
                <div class="summary-block">
                  <h3 class="summary-title">学业背景</h3>
                  <div class="summary-grid">
                    <div class="summary-item">
                      <span class="label">当前学历：</span>
                      <span class="value">{{ formData.academic.currentDegree || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">申请学历：</span>
                      <span class="value">{{ formData.academic.targetDegree || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">就读院校：</span>
                      <span class="value">{{ formData.academic.university || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">所学专业：</span>
                      <span class="value">{{ formData.academic.major || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">GPA：</span>
                      <span class="value">{{ formData.academic.gpa || '未填写' }}</span>
                    </div>
                  </div>
                </div>
                
                <div class="summary-block">
                  <h3 class="summary-title">语言成绩</h3>
                  <div class="summary-grid">
                    <div class="summary-item">
                      <span class="label">托福：</span>
                      <span class="value">{{ formData.language.toefl || formData.language.toeflStatus || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">雅思：</span>
                      <span class="value">{{ formData.language.ielts || formData.language.ieltsStatus || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">GRE：</span>
                      <span class="value">{{ formData.language.gre || formData.language.greStatus || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">GMAT：</span>
                      <span class="value">{{ formData.language.gmat || formData.language.gmatStatus || '未填写' }}</span>
                    </div>
                  </div>
                </div>
                
                <div class="summary-block">
                  <h3 class="summary-title">留学意向</h3>
                  <div class="summary-grid">
                    <div class="summary-item">
                      <span class="label">目标国家：</span>
                      <span class="value">{{ formData.intention.countries?.join(', ') || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">意向专业：</span>
                      <span class="value">{{ formData.intention.majors?.join(', ') || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">预算范围：</span>
                      <span class="value">{{ formData.intention.budget || '未填写' }}</span>
                    </div>
                    <div class="summary-item">
                      <span class="label">入学时间：</span>
                      <span class="value">{{ formData.intention.startTime || '未填写' }}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="agreement-section">
                <el-checkbox v-model="agreed">
                  我已阅读并同意<a href="#">《服务条款》</a>和<a href="#">《隐私政策》</a>
                </el-checkbox>
              </div>
            </div>
            
            <div class="step-actions">
              <el-button v-if="currentStep > 0" size="large" @click="prevStep">
                <el-icon><ArrowLeft /></el-icon>
                上一步
              </el-button>
              <el-button v-if="currentStep < 4" type="primary" size="large" @click="nextStep">
                下一步
                <el-icon><ArrowRight /></el-icon>
              </el-button>
              <el-button 
                v-if="currentStep === 4" 
                type="primary" 
                size="large" 
                :loading="submitting"
                @click="submitEvaluation"
              >
                提交评估申请
              </el-button>
            </div>
          </div>
          
          <div class="evaluation-result" v-else>
            <div class="result-header">
              <div class="result-icon">
                <el-icon :size="80"><CircleCheck /></el-icon>
              </div>
              <h2 class="result-title">评估申请提交成功！</h2>
              <p class="result-desc">我们的专业顾问将在24小时内与您联系，为您提供详细的申请评估报告</p>
            </div>
            
            <div class="result-stats">
              <div class="stat-item">
                <div class="stat-icon competitive">
                  <el-icon :size="32"><Trophy /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-value">综合竞争力</span>
                  <span class="stat-number">
                    {{ evaluationResult.competitiveness }}
                  </span>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-icon schools">
                  <el-icon :size="32"><OfficeBuilding /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-value">推荐院校</span>
                  <span class="stat-number">
                    {{ evaluationResult.recommendedSchools }}所
                  </span>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-icon success">
                  <el-icon :size="32"><Medal /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-value">预估成功率</span>
                  <span class="stat-number">
                    {{ evaluationResult.successRate }}%
                  </span>
                </div>
              </div>
            </div>
            
            <div class="result-actions">
              <el-button type="primary" size="large" @click="goToConsult">
                <el-icon><Phone /></el-icon>
                立即咨询顾问
              </el-button>
              <el-button size="large" @click="resetForm">
                重新评估
              </el-button>
            </div>
          </div>
        </div>
        
        <div class="evaluation-sidebar" v-if="!showResult">
          <div class="sidebar-card tips-card">
            <h3 class="sidebar-title">评估小贴士</h3>
            <div class="tips-list">
              <div class="tip-item">
                <div class="tip-icon">
                  <el-icon><InfoFilled /></el-icon>
                </div>
                <p>填写准确的GPA和语言成绩有助于获得更精准的评估</p>
              </div>
              <div class="tip-item">
                <div class="tip-icon">
                  <el-icon><InfoFilled /></el-icon>
                </div>
                <p>如有科研、实习或竞赛经历，建议详细填写以增加申请竞争力</p>
              </div>
              <div class="tip-item">
                <div class="tip-icon">
                  <el-icon><InfoFilled /></el-icon>
                </div>
                <p>提交后我们的顾问将在24小时内与您取得联系</p>
              </div>
              <div class="tip-item">
                <div class="tip-icon">
                  <el-icon><InfoFilled /></el-icon>
                </div>
                <p>您的个人信息将严格保密，仅用于留学咨询服务</p>
              </div>
            </div>
          </div>
          
          <div class="sidebar-card contact-card">
            <h3 class="sidebar-title">联系我们</h3>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { countries, majors } from '../data/mockData'

const router = useRouter()

const currentStep = ref(0)
const showResult = ref(false)
const submitting = ref(false)
const agreed = ref(false)

const years = computed(() => {
  const currentYear = new Date().getFullYear()
  return Array.from({ length: 10 }, (_, i) => currentYear + i)
})

const majorsList = majors

const basicFormRef = ref(null)
const academicFormRef = ref(null)
const languageFormRef = ref(null)
const intentionFormRef = ref(null)

const formData = reactive({
  basic: {
    name: '',
    gender: '',
    phone: '',
    email: '',
    city: '',
    contactTime: ''
  },
  academic: {
    currentDegree: '',
    targetDegree: '',
    university: '',
    major: '',
    gpa: '',
    gradYear: '',
    schoolType: '',
    experiences: ''
  },
  language: {
    toefl: '',
    toeflStatus: '',
    ielts: '',
    ieltsStatus: '',
    gre: '',
    greStatus: '',
    gmat: '',
    gmatStatus: '',
    other: ''
  },
  intention: {
    countries: [],
    majors: [],
    budget: '',
    startTime: '',
    otherRequirements: ''
  }
})

const basicRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号码', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入电子邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ]
}

const academicRules = {
  currentDegree: [{ required: true, message: '请选择当前学历', trigger: 'change' }],
  targetDegree: [{ required: true, message: '请选择申请学历', trigger: 'change' }]
}

const languageRules = {}

const intentionRules = {
  countries: [{ required: true, type: 'array', message: '请至少选择一个目标国家', trigger: 'change' }]
}

const evaluationResult = reactive({
  competitiveness: '良好',
  recommendedSchools: 12,
  successRate: 85
})

const nextStep = () => {
  let isValid = true
  
  if (currentStep.value === 0 && basicFormRef.value) {
    basicFormRef.value.validate((valid) => {
      if (!valid) isValid = false
    })
  } else if (currentStep.value === 1 && academicFormRef.value) {
    academicFormRef.value.validate((valid) => {
      if (!valid) isValid = false
    })
  } else if (currentStep.value === 3 && intentionFormRef.value) {
    intentionFormRef.value.validate((valid) => {
      if (!valid) isValid = false
    })
  }
  
  if (isValid) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const submitEvaluation = async () => {
  if (!agreed.value) {
    ElMessage.warning('请先阅读并同意服务条款和隐私政策')
    return
  }
  
  submitting.value = true
  
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  submitting.value = false
  showResult.value = true
}

const goToConsult = () => {
  router.push('/consult')
}

const resetForm = () => {
  showResult.value = false
  currentStep.value = 0
  agreed.value = false
  
  formData.basic = {
    name: '',
    gender: '',
    phone: '',
    email: '',
    city: '',
    contactTime: ''
  }
  formData.academic = {
    currentDegree: '',
    targetDegree: '',
    university: '',
    major: '',
    gpa: '',
    gradYear: '',
    schoolType: '',
    experiences: ''
  }
  formData.language = {
    toefl: '',
    toeflStatus: '',
    ielts: '',
    ieltsStatus: '',
    gre: '',
    greStatus: '',
    gmat: '',
    gmatStatus: '',
    other: ''
  }
  formData.intention = {
    countries: [],
    majors: [],
    budget: '',
    startTime: '',
    otherRequirements: ''
  }
}
</script>

<style scoped>
.evaluation-page {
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

.evaluation-wrapper {
  padding: 30px 0;
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 30px;
}

.progress-section {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  margin-bottom: 30px;
}

.evaluation-content {
  grid-column: 1;
}

.evaluation-main {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.step-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #1a1a1a;
}

.step-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.evaluation-form {
  max-width: 800px;
}

.evaluation-form :deep(.el-form-item__label) {
  font-weight: 500;
}

.step-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
}

.step-actions .el-button {
  border-radius: 24px;
  padding: 12px 32px;
}

.summary-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.summary-block {
  background: #f5f7fa;
  border-radius: 12px;
  padding: 20px;
}

.summary-title {
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 16px;
  color: #1a1a1a;
  display: flex;
  align-items: center;
  gap: 8px;
}

.summary-title::before {
  content: '';
  width: 4px;
  height: 16px;
  background: linear-gradient(180deg, #1890ff, #52c41a);
  border-radius: 2px;
}

.summary-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.summary-item {
  display: flex;
  gap: 8px;
  font-size: 14px;
}

.summary-item .label {
  color: #666;
  flex-shrink: 0;
}

.summary-item .value {
  color: #333;
  font-weight: 500;
}

.agreement-section {
  margin-top: 30px;
  padding: 16px;
  background: #fafafa;
  border-radius: 8px;
}

.agreement-section a {
  color: #1890ff;
}

.evaluation-result {
  background: #fff;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  text-align: center;
}

.result-header {
  margin-bottom: 40px;
}

.result-icon {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, rgba(82, 196, 26, 0.1), rgba(115, 209, 61, 0.1));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  color: #52c41a;
}

.result-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 12px;
  color: #1a1a1a;
}

.result-desc {
  font-size: 15px;
  color: #666;
  margin: 0;
}

.result-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 40px;
  padding: 30px;
  background: #f5f7fa;
  border-radius: 12px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 70px;
  height: 70px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon.competitive {
  background: linear-gradient(135deg, rgba(250, 173, 20, 0.1), rgba(255, 197, 61, 0.1));
  color: #faad14;
}

.stat-icon.schools {
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(64, 169, 255, 0.1));
  color: #1890ff;
}

.stat-icon.success {
  background: linear-gradient(135deg, rgba(82, 196, 26, 0.1), rgba(115, 209, 61, 0.1));
  color: #52c41a;
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
}

.stat-value {
  font-size: 13px;
  color: #666;
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
}

.result-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.result-actions .el-button {
  border-radius: 24px;
  padding: 14px 40px;
  font-size: 16px;
}

.evaluation-sidebar {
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

.tips-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tip-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.tip-icon {
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(82, 196, 26, 0.1));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890ff;
  flex-shrink: 0;
  font-size: 12px;
}

.tip-item p {
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.6;
}

.contact-info {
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

@media (max-width: 1024px) {
  .evaluation-wrapper {
    grid-template-columns: 1fr;
  }
  
  .evaluation-sidebar {
    order: -1;
  }
  
  .summary-section {
    grid-template-columns: 1fr;
  }
  
  .result-stats {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 40px 0;
  }
  
  .page-title {
    font-size: 28px;
  }
  
  .progress-section {
    padding: 20px;
  }
  
  .evaluation-main {
    padding: 20px;
  }
  
  .step-actions {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
  
  .stat-item {
    flex-direction: column;
    text-align: center;
  }
  
  .result-actions {
    flex-direction: column;
  }
}
</style>
