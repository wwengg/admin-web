<template>
  <el-dialog
    title="关联产品"
    :visible.sync="dialogVisible"
    width="640px"
    :close-on-click-modal="false"
    @open="handleOpen"
  >
    <div v-loading="loading">
      <div v-if="article" class="article-meta">
        <span class="meta-label">文章：</span>
        <span>{{ article.title }}（ID: {{ article.id }}）</span>
      </div>

      <el-form label-position="top">
        <el-form-item label="关联产品（多选，保存时全量覆盖）">
          <el-select
            v-model="selectedIds"
            multiple
            filterable
            remote
            reserve-keyword
            clearable
            placeholder="输入产品名称/编码搜索"
            :remote-method="searchProducts"
            :loading="searching"
            style="width: 100%;"
          >
            <el-option
              v-for="opt in options"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </el-select>
          <div v-if="selectedIds.length" class="hint">
            已选 {{ selectedIds.length }} 个产品，保存后将全量覆盖原有关联。
          </div>
        </el-form-item>
      </el-form>
    </div>

    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { listProductsByArticle, bindArticleProducts } from '@/api/articleService'
import { listProductsForSearch } from '@/api/erp/productService'

export default {
  name: 'BindProductsDialog',
  props: {
    visible: { type: Boolean, default: false },
    article: { type: Object, default: null }
  },
  data() {
    return {
      loading: false,
      searching: false,
      saving: false,
      selectedIds: [], // string[]（int64 → string，避免 JS 精度丢失）
      options: [] // {value, label}[]
    }
  },
  computed: {
    dialogVisible: {
      get() { return this.visible },
      set(v) { this.$emit('update:visible', v) }
    }
  },
  methods: {
    handleOpen() {
      this.selectedIds = []
      this.options = []
      this.loadExisting()
    },
    // 拉取已关联的产品，回填已选 ID + 注入 options（让已选项有可读 label）
    loadExisting() {
      if (!this.article || !this.article.id) return
      this.loading = true
      listProductsByArticle({ articleId: this.article.id }).then(res => {
        const items = (res && res.items) || []
        const selected = []
        items.forEach(it => {
          const pid = String(it.productId)
          selected.push(pid)
          // 避免重复；cms 端只 enriched 了 productName（其它产品字段需走 erp）
          if (!this.options.find(o => o.value === pid)) {
            this.options.push({
              value: pid,
              label: this.productLabel(it.productName, it.productId)
            })
          }
        })
        this.selectedIds = selected
      }).finally(() => {
        this.loading = false
      })
    },
    // 远程搜索产品
    searchProducts(keyword) {
      if (!keyword) {
        return
      }
      this.searching = true
      listProductsForSearch({ keyword: keyword, limit: 30 }).then(res => {
        const hits = (res && res.items) || []
        const incoming = hits.map(h => ({
          value: String(h.id),
          label: this.productLabel(h.name, h.id, h.code)
        }))
        // 合并：保留已选但不在新候选里的项（避免已选项 label 丢失）
        const merged = incoming.slice()
        this.options.forEach(existing => {
          if (this.selectedIds.includes(existing.value) && !merged.find(m => m.value === existing.value)) {
            merged.push(existing)
          }
        })
        this.options = merged
      }).finally(() => {
        this.searching = false
      })
    },
    productLabel(name, id, code) {
      if (name) return code ? `${name}（${code}）` : name
      return `产品#${id}`
    },
    handleSave() {
      if (!this.article || !this.article.id) {
        this.$message.warning('缺少文章 ID')
        return
      }
      this.saving = true
      bindArticleProducts({
        articleId: this.article.id,
        productIds: this.selectedIds.slice()
      }).then(() => {
        this.$message.success('保存成功')
        this.$emit('bound')
        this.dialogVisible = false
      }).finally(() => {
        this.saving = false
      })
    }
  }
}
</script>

<style scoped>
.article-meta {
  margin-bottom: 12px;
  color: #606266;
  font-size: 13px;
}
.article-meta .meta-label {
  color: #909399;
}
.hint {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
}
</style>
