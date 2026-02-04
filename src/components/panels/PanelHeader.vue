<script setup>
defineProps({
  title: { type: String, required: true },
})
</script>

<template>
  <div class="panel-header">
    <span class="header-title">{{ title }}</span>
  </div>
</template>

<style scoped>
.panel-header {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  min-height: 36px;
  padding: 8px 14px 10px 40px;
  margin: 4px 4px 12px 4px;
  background: url('https://custom.3dnest.cn/ioc/dsm/assets/img/navLeft.png') no-repeat;
  background-size: 100% 100%;
}
.header-title {
  font-family: 'Source Han Sans CN', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}
</style>
