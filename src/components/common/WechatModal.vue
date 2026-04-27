<template>
  <el-dialog
    v-model="dialogVisible"
    title=""
    width="420px"
    :show-close="false"
    :close-on-click-modal="true"
    :close-on-press-escape="true"
    class="wechat-modal"
    custom-class="wechat-modal-custom"
  >
    <div class="wechat-modal-content">
      <div class="modal-header">
        <div class="header-icon">
          <el-icon :size="40"><ChatDotRound /></el-icon>
        </div>
        <h3>添加留学顾问微信</h3>
        <p class="subtitle">获取一对一专业留学规划指导</p>
      </div>
      
      <div class="qr-section">
        <div class="qr-code-wrapper">
          <div class="qr-code-placeholder">
            <el-icon :size="80"><QRCode /></el-icon>
          </div>
          <div class="scan-hint">
            <el-icon><Pointer /></el-icon>
            <span>扫码添加顾问微信</span>
          </div>
        </div>
        
        <div class="wechat-info">
          <div class="info-item">
            <span class="label">微信号：</span>
            <span class="value wechat-id">studyabroad888</span>
            <el-button type="primary" size="small" @click="copyWechatId">
              <el-icon><CopyDocument /></el-icon>
              复制
            </el-button>
          </div>
          <div class="info-item">
            <span class="label">顾问：</span>
            <span class="value">张老师</span>
          </div>
          <div class="info-item">
            <span class="label">服务时间：</span>
            <span class="value">9:00 - 21:00</span>
          </div>
        </div>
      </div>
      
      <div class="benefits">
        <h4>添加微信即可获得</h4>
        <div class="benefits-list">
          <div class="benefit-item">
            <div class="benefit-icon free">免费</div>
            <span>一对一留学规划咨询</span>
          </div>
          <div class="benefit-item">
            <div class="benefit-icon doc">资料</div>
            <span>最新留学资讯与政策解读</span>
          </div>
          <div class="benefit-item">
            <div class="benefit-icon eval">评估</div>
            <span>专业背景评估与选校建议</span>
          </div>
          <div class="benefit-item">
            <div class="benefit-icon app">申请</div>
            <span>申请材料指导与文书建议</span>
          </div>
        </div>
      </div>
      
      <div class="modal-actions">
        <el-button type="primary" class="primary-action" @click="handleConfirm">
          <el-icon><Check /></el-icon>
          我已添加微信
        </el-button>
        <el-button class="secondary-action" @click="handleRemindLater">
          <el-icon><Clock /></el-icon>
          稍后提醒
        </el-button>
      </div>
      
      <div class="close-hint">
        <span>如果不需要，可以点击右上角关闭</span>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useModalStore } from '../../stores/modalStore'

const route = useRoute()
const modalStore = useModalStore()
const dialogVisible = ref(false)

const pageVisitedMap = ref(new Map())
const remindLaterMap = ref(new Map())
let timer = null
let previousRoutePath = ref('')

watch(
  () => modalStore.wechatModalVisible,
  (newVal) => {
    dialogVisible.value = newVal
  }
)

watch(dialogVisible, (newVal) => {
  if (!newVal) {
    modalStore.hideWechatModal()
  }
})

const showModalWithRecord = () => {
  const currentPath = route.path
  modalStore.showWechatModal()
  pageVisitedMap.value.set(currentPath, Date.now())
}

const initPageTrigger = () => {
  const currentPath = route.path
  
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  
  window.scrollTo(0, 0)
  
  const remindLaterTime = remindLaterMap.value.get(currentPath) || 0
  if (remindLaterTime > 0) {
    const now = Date.now()
    const elapsed = now - remindLaterTime
    const remaining = modalStore.wechatModalInterval - elapsed
    
    if (remaining > 0) {
      modalStore.setScrollTriggered(false)
      timer = setTimeout(() => {
        if (!modalStore.scrollTriggered) {
          showModalWithRecord()
          remindLaterMap.value.delete(currentPath)
        }
      }, remaining)
      return
    } else {
      remindLaterMap.value.delete(currentPath)
    }
  }
  
  const now = Date.now()
  const lastShownTime = pageVisitedMap.value.get(currentPath) || 0
  
  if (now - lastShownTime < modalStore.wechatModalInterval) {
    return
  }
  
  modalStore.setScrollTriggered(false)
  
  timer = setTimeout(() => {
    if (!modalStore.scrollTriggered) {
      showModalWithRecord()
    }
  }, modalStore.wechatModalDelay)
}

const handleScroll = () => {
  if (modalStore.scrollTriggered) return
  
  const scrollY = window.scrollY
  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight
  
  const scrollPercentage = (scrollY / (documentHeight - windowHeight)) * 100
  
  if (scrollY > modalStore.scrollThreshold || scrollPercentage > 30) {
    modalStore.setScrollTriggered(true)
    showModalWithRecord()
  }
}

watch(
  () => route.path,
  (newPath, oldPath) => {
    if (newPath !== oldPath) {
      previousRoutePath.value = oldPath
      initPageTrigger()
    }
  }
)

const copyWechatId = () => {
  navigator.clipboard.writeText('studyabroad888').then(() => {
    ElMessage.success('微信号已复制，请打开微信添加')
  }).catch(() => {
    ElMessage.error('复制失败，请手动复制：studyabroad888')
  })
}

const handleConfirm = () => {
  ElMessage.success('感谢您的信任！顾问会尽快与您联系')
  dialogVisible.value = false
  modalStore.hideWechatModal()
}

const handleRemindLater = () => {
  const currentPath = route.path
  ElMessage.info('已为您设置稍后提醒，60秒后将再次展示')
  dialogVisible.value = false
  modalStore.hideWechatModal()
  
  remindLaterMap.value.set(currentPath, Date.now())
  modalStore.setScrollTriggered(false)
  
  if (timer) {
    clearTimeout(timer)
  }
  
  timer = setTimeout(() => {
    if (!modalStore.scrollTriggered) {
      showModalWithRecord()
      remindLaterMap.value.delete(currentPath)
    }
  }, modalStore.wechatModalInterval)
}

onMounted(() => {
  initPageTrigger()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  if (timer) {
    clearTimeout(timer)
  }
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.wechat-modal-content {
  padding: 0;
}

.modal-header {
  text-align: center;
  padding: 30px 30px 20px;
  background: linear-gradient(135deg, #1890ff 0%, #52c41a 100%);
  margin: -20px -20px 0;
  border-radius: 4px 4px 0 0;
  color: #fff;
}

.header-icon {
  width: 70px;
  height: 70px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.modal-header h3 {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 8px;
}

.subtitle {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.qr-section {
  display: flex;
  gap: 24px;
  padding: 24px 0;
  border-bottom: 1px solid #f0f0f0;
}

.qr-code-wrapper {
  text-align: center;
}

.qr-code-placeholder {
  width: 140px;
  height: 140px;
  background: #f5f5f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  border: 2px dashed #ddd;
  margin-bottom: 12px;
}

.scan-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
  background: #f5f7fa;
  padding: 6px 12px;
  border-radius: 20px;
}

.wechat-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
}

.info-item {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.label {
  font-size: 14px;
  color: #666;
  min-width: 70px;
}

.value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.wechat-id {
  color: #1890ff;
  font-size: 16px;
  letter-spacing: 1px;
}

.benefits {
  padding: 20px 0;
}

.benefits h4 {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.benefits h4::before {
  content: '';
  width: 4px;
  height: 16px;
  background: linear-gradient(180deg, #1890ff, #52c41a);
  border-radius: 2px;
}

.benefits-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #666;
}

.benefit-icon {
  width: 40px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  border-radius: 4px;
  flex-shrink: 0;
}

.benefit-icon.free {
  background: rgba(82, 196, 26, 0.1);
  color: #52c41a;
}

.benefit-icon.doc {
  background: rgba(24, 144, 255, 0.1);
  color: #1890ff;
}

.benefit-icon.eval {
  background: rgba(250, 173, 20, 0.1);
  color: #faad14;
}

.benefit-icon.app {
  background: rgba(245, 108, 108, 0.1);
  color: #f56c6c;
}

.modal-actions {
  display: flex;
  gap: 12px;
  padding: 8px 0 16px;
}

.primary-action {
  flex: 1;
  height: 44px;
  font-size: 15px;
  border-radius: 8px;
  background: linear-gradient(135deg, #1890ff 0%, #52c41a 100%);
  border: none;
}

.primary-action:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
}

.secondary-action {
  flex: 1;
  height: 44px;
  font-size: 15px;
  border-radius: 8px;
  color: #666;
}

.close-hint {
  text-align: center;
  font-size: 12px;
  color: #999;
  padding-top: 8px;
}

:deep(.wechat-modal-custom .el-dialog__header) {
  display: none;
}

:deep(.wechat-modal-custom .el-dialog__body) {
  padding: 0;
}

@media (max-width: 480px) {
  :deep(.wechat-modal-custom) {
    width: 90% !important;
    max-width: 360px;
  }
  
  .qr-section {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .wechat-info {
    align-items: center;
  }
  
  .benefits-list {
    grid-template-columns: 1fr;
  }
  
  .modal-actions {
    flex-direction: column;
  }
}
</style>
