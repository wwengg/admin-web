<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        v-model="query.keyword"
        placeholder="标题/关键词"
        style="width: 240px;"
        class="filter-item"
        clearable
        @keyup.enter.native="handleFilter"
      />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">
        搜索
      </el-button>
    </div>

    <el-table
      v-loading="listLoading"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
    >
      <el-table-column label="ID" prop="id" align="center" width="100">
        <template slot-scope="{row}">
          <span>{{ row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column label="标题" min-width="220px">
        <template slot-scope="{row}">
          <span>{{ row.title }}</span>
        </template>
      </el-table-column>
      <el-table-column label="描述" min-width="280px" show-overflow-tooltip>
        <template slot-scope="{row}">
          <span>{{ row.description }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100px" align="center">
        <template slot-scope="{row}">
          <el-tag :type="statusTagType(row.status)">
            {{ statusLabel(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="类型" width="90px" align="center">
        <template slot-scope="{row}">
          <span>{{ typeLabel(row.type) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="浏览" width="80px" align="center" prop="viewCount" />
      <el-table-column label="创建时间" width="170px" align="center" prop="createdAt" />
      <el-table-column label="操作" align="center" width="180" class-name="small-padding fixed-width">
        <template slot-scope="{row}">
          <el-button type="primary" size="mini" icon="el-icon-link" @click="handleBindProducts(row)">
            关联产品
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="query.page"
      :limit.sync="query.pageSize"
      @pagination="getList"
    />

    <!-- 关联产品弹窗 -->
    <bind-products-dialog
      v-if="bindDialog.visible"
      :visible.sync="bindDialog.visible"
      :article="bindDialog.article"
      @bound="onBound"
    />
  </div>
</template>

<script>
import waves from '@/directive/waves'
import Pagination from '@/components/Pagination'
import { findArticleList } from '@/api/articleService'
import BindProductsDialog from './components/BindProductsDialog.vue'

// ArticleStatus 枚举（pbarticle.proto）
const STATUS_LABEL = { 0: '公开', 1: '私密', 2: '草稿' }
const STATUS_TAG = { 0: 'success', 1: 'info', 2: 'warning' }
// ArticleType 枚举
const TYPE_LABEL = { 0: '原创', 1: '转载', 2: '翻译' }

export default {
  name: 'CmsArticleList',
  components: { Pagination, BindProductsDialog },
  directives: { waves },
  data() {
    return {
      list: [],
      total: 0,
      listLoading: false,
      query: {
        page: 1,
        pageSize: 20,
        keyword: ''
      },
      bindDialog: {
        visible: false,
        article: null
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    getList() {
      this.listLoading = true
      const payload = {
        pageInfo: { page: this.query.page, pageSize: this.query.pageSize },
        query: this.query.keyword ? { title: this.query.keyword } : {}
      }
      findArticleList(payload).then(res => {
        // FindArticleReply: { code, msg, list, total }
        this.list = res.list || []
        this.total = Number(res.total || 0)
      }).finally(() => {
        this.listLoading = false
      })
    },
    handleFilter() {
      this.query.page = 1
      this.getList()
    },
    handleBindProducts(row) {
      this.bindDialog.article = row
      this.bindDialog.visible = true
    },
    onBound() {
      // 保存成功后可在此刷新列表（关联计数等），目前无需处理
    },
    statusLabel(s) {
      return STATUS_LABEL[s] || String(s)
    },
    statusTagType(s) {
      return STATUS_TAG[s] || ''
    },
    typeLabel(t) {
      return TYPE_LABEL[t] || String(t)
    }
  }
}
</script>

<style scoped>
.filter-container {
  margin-bottom: 16px;
}
</style>
