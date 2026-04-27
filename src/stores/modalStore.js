import { defineStore } from 'pinia'

export const useModalStore = defineStore('modal', {
  state: () => ({
    wechatModalVisible: false,
    wechatModalDelay: 10000,
    wechatModalInterval: 60000,
    lastShownTime: 0,
    scrollTriggered: false,
    scrollThreshold: 500
  }),
  
  actions: {
    showWechatModal() {
      const now = Date.now()
      if (now - this.lastShownTime < this.wechatModalInterval) {
        return
      }
      this.wechatModalVisible = true
      this.lastShownTime = now
    },
    
    hideWechatModal() {
      this.wechatModalVisible = false
    },
    
    setScrollTriggered(value) {
      this.scrollTriggered = value
    }
  }
})
