<template>
  <footer class="app-footer">
    <div class="container footer-container">
      <div class="footer-main">
        <div class="footer-brand">
          <div class="logo">
            <div class="logo-icon">
              <el-icon :size="28"><School /></el-icon>
            </div>
            <div class="logo-text">
              <h3>留学咨询网</h3>
              <p>专业留学规划服务</p>
            </div>
          </div>
          <p class="brand-desc">
            留学咨询网致力于为中国学生提供专业、全面的留学咨询服务。我们拥有资深的留学顾问团队，帮助数千名学生实现留学梦想。
          </p>
          <div class="contact-info">
            <div class="contact-item">
              <el-icon><Phone /></el-icon>
              <span>400-888-8888</span>
            </div>
            <div class="contact-item">
              <el-icon><Message /></el-icon>
              <span>contact@studyabroad.com</span>
            </div>
            <div class="contact-item">
              <el-icon><Location /></el-icon>
              <span>北京市朝阳区建国路88号</span>
            </div>
          </div>
        </div>
        
        <div class="footer-links">
          <div class="links-column">
            <h4>留学国家</h4>
            <router-link to="/schools?country=美国">美国留学</router-link>
            <router-link to="/schools?country=英国">英国留学</router-link>
            <router-link to="/schools?country=澳洲">澳洲留学</router-link>
            <router-link to="/schools?country=加拿大">加拿大留学</router-link>
            <router-link to="/schools?country=新加坡">新加坡留学</router-link>
          </div>
          
          <div class="links-column">
            <h4>留学服务</h4>
            <router-link to="/news">留学资讯</router-link>
            <router-link to="/schools">院校查询</router-link>
            <router-link to="/evaluation">申请评估</router-link>
            <router-link to="/cases">成功案例</router-link>
            <router-link to="/consult">在线咨询</router-link>
          </div>
          
          <div class="links-column">
            <h4>热门专业</h4>
            <router-link to="/schools?major=计算机科学">计算机科学</router-link>
            <router-link to="/schools?major=金融学">金融学</router-link>
            <router-link to="/schools?major=管理学">管理学</router-link>
            <router-link to="/schools?major=工程学">工程学</router-link>
            <router-link to="/schools?major=艺术设计">艺术设计</router-link>
          </div>
          
          <div class="links-column">
            <h4>关注我们</h4>
            <div class="qrcode-section">
              <div class="qrcode-item">
                <div class="qrcode-placeholder">
                  <el-icon :size="40"><QRCode /></el-icon>
                </div>
                <p>微信公众号</p>
              </div>
              <div class="qrcode-item">
                <div class="qrcode-placeholder">
                  <el-icon :size="40"><ChatDotRound /></el-icon>
                </div>
                <p>顾问微信</p>
              </div>
            </div>
            <div class="social-links">
              <el-button type="text" circle size="small">
                <el-icon><ChatDotRound /></el-icon>
              </el-button>
              <el-button type="text" circle size="small">
                <el-icon><Picture /></el-icon>
              </el-button>
              <el-button type="text" circle size="small">
                <el-icon><VideoCamera /></el-icon>
              </el-button>
              <el-button type="text" circle size="small">
                <el-icon><Share /></el-icon>
              </el-button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <div class="bottom-left">
          <p>© 2024 留学咨询网 版权所有 | 京ICP备12345678号</p>
        </div>
        <div class="bottom-right">
          <a href="#">隐私政策</a>
          <span class="separator">|</span>
          <a href="#">服务条款</a>
          <span class="separator">|</span>
          <a href="#">关于我们</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.app-footer {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
  padding-top: 60px;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-main {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 60px;
  margin-bottom: 40px;
}

.footer-brand .logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.footer-brand .logo-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #1890ff 0%, #52c41a 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.footer-brand .logo-text h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
  color: #fff;
}

.footer-brand .logo-text p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin: 4px 0 0;
  line-height: 1;
}

.brand-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.8;
  margin-bottom: 24px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.contact-item .el-icon {
  color: #1890ff;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.links-column h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #fff;
  position: relative;
}

.links-column h4::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 30px;
  height: 2px;
  background: linear-gradient(90deg, #1890ff, #52c41a);
  border-radius: 1px;
}

.links-column a {
  display: block;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

.links-column a:hover {
  color: #1890ff;
  padding-left: 4px;
}

.qrcode-section {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.qrcode-item {
  text-align: center;
}

.qrcode-placeholder {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  color: rgba(255, 255, 255, 0.5);
}

.qrcode-item p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.social-links {
  display: flex;
  gap: 8px;
}

.social-links .el-button {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

.social-links .el-button:hover {
  background: #1890ff;
  color: #fff;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 24px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bottom-left p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
}

.bottom-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bottom-right a {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  transition: color 0.3s ease;
}

.bottom-right a:hover {
  color: #1890ff;
}

.separator {
  color: rgba(255, 255, 255, 0.3);
}

@media (max-width: 1024px) {
  .footer-main {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .app-footer {
    padding-top: 40px;
  }
  
  .footer-links {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .qrcode-section {
    justify-content: flex-start;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
  
  .bottom-right {
    justify-content: center;
  }
}
</style>
