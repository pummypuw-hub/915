import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    isConsulted: false,
    consultationForm: {
      name: '',
      phone: '',
      email: '',
      country: '',
      major: '',
      degree: '',
      gpa: '',
      languageScore: '',
      message: ''
    }
  }),
  
  actions: {
    setUserInfo(info) {
      this.userInfo = info
    },
    
    setConsultationForm(form) {
      this.consultationForm = { ...this.consultationForm, ...form }
    },
    
    resetConsultationForm() {
      this.consultationForm = {
        name: '',
        phone: '',
        email: '',
        country: '',
        major: '',
        degree: '',
        gpa: '',
        languageScore: '',
        message: ''
      }
    },
    
    submitConsultation() {
      this.isConsulted = true
      this.resetConsultationForm()
    }
  }
})
