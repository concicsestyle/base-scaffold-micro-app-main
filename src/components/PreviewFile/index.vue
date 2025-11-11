<!--<script setup lang="ts">-->
<!--//引入VueOfficeDocx组件-->
<!--import VueOfficeDocx from '@vue-office/docx';-->
<!--import VueOfficeExcel from '@vue-office/excel';-->
<!--import VueOfficePdf from '@vue-office/pdf';-->
<!--//引入相关样式-->
<!--import '@vue-office/docx/lib/index.css';-->
<!--import '@vue-office/excel/lib/index.css';-->

<!--const props = defineProps({-->
<!--  fileType: {-->
<!--    type: String,-->
<!--    default: 'docx'-->
<!--  }-->
<!--});-->
<!--const url = ref(); // 文档网络地址-->
<!--const pdfKey = ref(0);-->

<!--const options = ref({-->
<!--  minColLength: 20, // excel最少渲染多少列，如果想实现xlsx文件内容有几列，就渲染几列，可以将此值设置为0.-->
<!--  minRowLength: 50, // excel最少渲染多少行，如果想实现根据xlsx实际函数渲染，可以将此值设置为0.-->
<!--  widthOffset: 0, //如果渲染出来的结果感觉单元格宽度不够，可以在默认渲染的列表宽度上再加 0px宽-->
<!--  heightOffset: 0, //在默认渲染的列表高度上再加 0px高-->
<!--  beforeTransformData: (workbookData) => {-->
<!--    console.log(workbookData);-->
<!--    return workbookData;-->
<!--  }, //底层通过exceljs获取excel文件内容，通过该钩子函数，可以对获取的excel文件内容进行修改，比如某个单元格的数据显示不正确，可以在此自行修改每个单元格的value值。-->
<!--  transformData: (workbookData) => {-->
<!--    return workbookData;-->
<!--  } //将获取到的excel数据进行处理之后且渲染到页面之前，可通过transformData对即将渲染的数据及样式进行修改，此时每个单元格的text值就是即将渲染到页面上的内容-->
<!--});-->

<!--const renderedHandler = () => {-->
<!--  console.log('渲染完成');-->
<!--};-->

<!--const errorHandler = (error: any) => {-->
<!--  console.log('渲染失败', error);-->
<!--};-->
<!--</script>-->

<!--<template>-->
<!--  <div>-->
<!--    <vue-office-docx v-show="['docx'].includes(props.fileType)" :src="url" style="height: 100vh" @rendered="renderedHandler" @error="errorHandler" />-->
<!--    <vue-office-excel-->
<!--      v-show="['xlsx'].includes(props.fileType)"-->
<!--      :src="url"-->
<!--      style="height: 100vh"-->
<!--      @rendered="renderedHandler"-->
<!--      @error="errorHandler"-->
<!--    />-->
<!--    <vue-office-pdf-->
<!--      v-show="['pdf'].includes(props.fileType)"-->
<!--      :src="url"-->
<!--      :key="pdfKey"-->
<!--      style="height: 100vh"-->
<!--      @rendered="renderedHandler"-->
<!--      @error="errorHandler"-->
<!--    />-->

<!--    &lt;!&ndash; 图片预览 &ndash;&gt;-->
<!--    <el-image v-show="['jpg', 'png', 'jpeg'].includes(props.fileType)" style="width: 100px; height: 100px" :src="url" fit="fill" />-->
<!--  </div>-->
<!--</template>-->

<!--<style scoped lang="scss"></style>-->
