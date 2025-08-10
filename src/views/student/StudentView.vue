<template>
  <div class="student-main">
    <div class="student-query">
      <el-form :inline="true" :model="formInline" class="form-inline">
        <el-form-item label="姓名">
          <el-input v-model="formInline.studentName" placeholder="请输入姓名" clearable />
        </el-form-item>
        <el-form-item label="地址">
          <el-input v-model="formInline.studentAddress" placeholder="请输入地址" clearable />
        </el-form-item>
        <el-form-item label="学号">
          <el-input v-model="formInline.studentNo" placeholder="请输入学号" clearable type="number" />
        </el-form-item>
        <el-form-item label="年级">
          <el-select v-model="formInline.gradeId" placeholder="请选择年级" clearable>
            <el-option v-for="(item, index) in gradeData" :key="index" :label="item.gradeName"
              :value="item.gradeId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年龄">
          <el-input v-model="formInline.studentAge" placeholder="请输入年龄" clearable type="number" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit">查询</el-button>
          <el-button type="primary" @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="student-data">
      <el-table :data="tableData" style="width: 100%" class="student-table">
        <el-table-column label="id" prop="studentId" />
        <el-table-column label="学生姓名" prop="studentName" />
        <el-table-column label="学生生日" prop="studentBirth" />
        <el-table-column label="学生地址" prop="studentAddress" />
        <el-table-column label="学生学号" prop="studentNo" />
        <el-table-column label="学生年级" prop="gradeId" />
        <el-table-column label="学生年龄" prop="studentAge" />
        <el-table-column fixed="right">
          <template #header>
            <el-button type="primary" @click="handleAdd">
              新增
            </el-button>
          </template>
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.$index, scope.row)">
              修改
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.$index, scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="student-page">
      <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[10, 20, 30, 40, 50, 100]"
        :size="'large'" layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
        @current-change="handleCurrentChange" />
    </div>
  </div>

  <!-- 修改/新增学生对话框 -->
  <el-dialog v-model="dialogFormVisible" :title="formTitle" width="500">
    <el-form :model="formStudent" label-width="auto" style="max-width: 600px">
      <el-form-item label="学生姓名">
        <el-input v-model="formStudent.studentName" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item label="学生生日">
        <el-col>
          <el-date-picker v-model="formStudent.studentBirth" type="date" placeholder="选择日期..." style="width: 100%" />
        </el-col>
      </el-form-item>
      <el-form-item label="学生地址">
        <el-input v-model="formStudent.studentAddress" placeholder="请输入地址" />
      </el-form-item>
      <el-form-item label="学生年级">
        <el-select v-model="formStudent.gradeId" placeholder="请选择年级" clearable>
          <el-option v-for="(item, index) in gradeData" :key="index" :label="item.gradeName"
            :value="item.gradeId"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="学生学号">
        <el-input v-model="formStudent.studentNo" placeholder="请输入学号" type="number" />
      </el-form-item>
      <el-form-item label="学生年龄">
        <el-input v-model="formStudent.studentAge" placeholder="请输入年龄" type="number" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="onSubmitStudentForm">
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>

  <!-- 删除学生对话框 -->
  <el-dialog v-model="dialogDeleteVisible" title="Tips" width="500">
    <span>您确定要删除id为{{ deleteId }}的学生数据吗？</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogDeleteVisible = false">取消</el-button>
        <el-button type="primary" @click="executeDelete">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
  import { onMounted, ref } from 'vue'
  import { listStudentByConditionPage, getGradeAll, saveStudent, updateStudent, deleteStudent } from '@/api/getData';
  import { ElNotification } from 'element-plus';

  const pageNo = ref(1)
  const pageSize = ref(10)
  const total = ref(100)
  const dialogFormVisible = ref(false)
  const dialogDeleteVisible = ref(false)
  const formTitle = ref('')
  const deleteId = ref('')
  const isEdit = ref(false)

  const gradeData = ref([{
    gradeName: '年级名',
    gradeId: ''
  }])

  // 查询表单
  const formInline = ref({
    studentName: '',
    studentAddress: '',
    studentNo: '',
    gradeId: '',
    studentAge: ''
  })

  // 修改/新增学生表单
  const formStudent = ref({
    studentName: '',
    studentBirth: '',
    studentAddress: '',
    gradeId: '',
    studentNo: '',
    studentAge: ''
  })

  // 表格数据
  const tableData = ref([])

  // 查询学生数据并更新表格
  const onSubmit = () => {
    formInline.value.pageNo = pageNo.value
    formInline.value.pageSize = pageSize.value
    listStudentByConditionPage(formInline.value).then((res) => {
      if (res && res.data) {
        tableData.value = res.data.records
        total.value = res.data.total
      }
    })
  }

  // 提交学生表单
  const onSubmitStudentForm = () => {
    isEdit.value && (formStudent.value.studentBirth = parseDateFormat(formStudent.value.studentBirth))
    const apiPromise = isEdit.value ? updateStudent(formStudent.value) : saveStudent(formStudent.value)
    apiPromise
      .then(() => {
        onSubmit()
        ElNotification({
          title: '系统提示',
          message: isEdit.value ? '修改学生成功' : '新增学生成功',
          type: 'success'
        })
      })
      .catch(err => {
        console.dir(err)
        ElNotification({
          title: '系统错误',
          message: isEdit.value ? '修改学生失败' : '新增学生失败',
          type: 'error',
        })
      })
    dialogFormVisible.value = false
  }

  const resetSearch = () => {
    formInline.value = {};
  }

  // 点击编辑按钮触发
  const handleEdit = (index, row) => {
    isEdit.value = true
    formTitle.value = '修改学生'
    console.log(index)
    formStudent.value = { ...row }
    console.log(formStudent.value)
    dialogFormVisible.value = true
  }

  // 点击删除按钮触发
  const handleDelete = (index, row) => {
    console.log(index, row)
    deleteId.value = row.studentId
    dialogDeleteVisible.value = true;
  }

  // 点击新增按钮触发
  const handleAdd = () => {
    isEdit.value = false
    formStudent.value = {
      studentName: '',
      studentBirth: '',
      studentAddress: '',
      gradeId: '',
      studentNo: '',
      studentAge: ''
    }
    formTitle.value = '新增学生'
    dialogFormVisible.value = true
  }

  // 分页处理
  const handleSizeChange = (val) => {
    pageSize.value = val
    onSubmit()
  }

  const handleCurrentChange = (val) => {
    pageNo.value = val
    onSubmit()
  }

  // 执行删除操作
  const executeDelete = () => {
    deleteStudent(deleteId.value).then(() => {
      ElNotification({
        title: '系统提示',
        message: '删除学生成功',
        type: 'success'
      })
      dialogDeleteVisible.value = false
      onSubmit()
    }).catch(err => {
      console.dir(err)
      ElNotification({
        title: '系统错误',
        message: '删除学生失败',
        type: 'error',
      })
    })
  }

  // 获取所有年级数据
  const getGradeData = () => {
    getGradeAll().then(res => {
      if (res && res !== -1) {
        gradeData.value = res.data
      }
    })
  }

  // 格式化日期
  const parseDateFormat = (date) => {
    if (!date) return ''
    if (typeof date === 'string') return date
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
  }

  onMounted(() => {
    onSubmit()
    getGradeData()
  })
</script>

<style scoped>
  .student-main {
    min-height: calc(100vh - 60px);
    background-color: #f5f5f5;
  }

  .student-query {
    padding: 20px;
    display: flex;
    justify-content: center;
  }

  .student-data {
    margin: -10px 40px 10px 40px;
  }

  .student-table {
    width: 100%;
    padding: 10px 0px;
    background-color: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  :deep(.student-table .el-table__cell) {
    padding-left: 20px !important;
    padding-right: 20px !important;
  }

  .el-table {
    table-layout: fixed;
    width: 100%;
  }

  .form-inline {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .form-inline .el-input {
    --el-input-width: 200px;
    margin-bottom: 0;
  }

  .form-inline .el-select {
    --el-select-width: 200px;
  }

  /* :deep(.el-form-item) {
    margin-bottom: 0;
  } */

  .student-page {
    display: flex;
    justify-content: center;
    margin: 30px 40px;
  }

</style>
