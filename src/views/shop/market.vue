<template>
  <div class="shop-market">
    <div class="page-header">
      <div class="page-title"><h1>功能市场管理</h1><p>功能区块 / 套餐 / 周期字典 配置</p></div>
    </div>

    <el-card class="tab-card">
      <el-tabs v-model="activeTab" @tab-click="onTab">
        <!-- 功能区块 -->
        <el-tab-pane label="功能区块" name="feature">
          <div class="tab-toolbar">
            <el-button type="primary" size="small" icon="el-icon-plus" @click="editFeature(null)">新增功能</el-button>
          </div>
          <el-table v-loading="loading" :data="features" size="mini" style="width:100%">
            <el-table-column prop="code" label="code" width="180" />
            <el-table-column prop="name" label="名称" width="140" />
            <el-table-column prop="summary" label="描述" min-width="220" />
            <el-table-column prop="route" label="路由" width="200" />
            <el-table-column label="状态" width="80">
              <template slot-scope="{ row }">
                <el-tag size="mini" :type="row.status === 10 ? 'success' : 'info'">{{ row.status === 10 ? '上架' : '下架' }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="140">
              <template slot-scope="{ row }">
                <el-button size="mini" type="text" @click="editFeature(row)">编辑</el-button>
                <el-button size="mini" type="text" style="color:#f56c6c" @click="del('deleteFeature', row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 套餐 -->
        <el-tab-pane label="套餐" name="plan">
          <div class="tab-toolbar">
            <el-button type="primary" size="small" icon="el-icon-plus" @click="editPlan(null)">新增套餐</el-button>
          </div>
          <el-table v-loading="loading" :data="plans" size="mini" style="width:100%">
            <el-table-column prop="name" label="套餐" width="160" />
            <el-table-column label="功能" min-width="200">
              <template slot-scope="{ row }">{{ (row.featureCodes || []).join('、') }}</template>
            </el-table-column>
            <el-table-column label="档位" min-width="240">
              <template slot-scope="{ row }">
                <el-tag v-for="d in row.durations" :key="d.id" size="mini" style="margin-right:4px">
                  {{ d.name }} {{ d.pricePoints === 0 ? '免费' : d.pricePoints + '分' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="80">
              <template slot-scope="{ row }">
                <el-tag size="mini" :type="row.status === 10 ? 'success' : 'info'">{{ row.status === 10 ? '上架' : '下架' }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="140">
              <template slot-scope="{ row }">
                <el-button size="mini" type="text" @click="editPlan(row)">编辑</el-button>
                <el-button size="mini" type="text" style="color:#f56c6c" @click="del('deletePlan', row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 周期字典 -->
        <el-tab-pane label="周期字典" name="duration">
          <div class="tab-toolbar">
            <el-button type="primary" size="small" icon="el-icon-plus" @click="editDuration(null)">新增周期</el-button>
          </div>
          <el-table v-loading="loading" :data="durations" size="mini" style="width:100%">
            <el-table-column prop="name" label="名称" width="140" />
            <el-table-column label="时长" width="180">
              <template slot-scope="{ row }">{{ row.durationSeconds }} 秒（约 {{ Math.round(row.durationSeconds/86400) }} 天）</template>
            </el-table-column>
            <el-table-column label="状态" width="80">
              <template slot-scope="{ row }">
                <el-tag size="mini" :type="row.status === 10 ? 'success' : 'info'">{{ row.status === 10 ? '启用' : '停用' }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120">
              <template slot-scope="{ row }">
                <el-button size="mini" type="text" @click="editDuration(row)">编辑</el-button>
                <el-button size="mini" type="text" style="color:#f56c6c" @click="del('deleteDurationOption', row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 功能区块编辑 -->
    <el-dialog :title="formFeature.id ? '编辑功能' : '新增功能'" :visible.sync="featureVisible" width="560px">
      <el-form :model="formFeature" label-width="80px" size="small">
        <el-form-item label="code" required><el-input v-model="formFeature.code" :disabled="!!formFeature.id" /></el-form-item>
        <el-form-item label="名称" required><el-input v-model="formFeature.name" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="formFeature.summary" /></el-form-item>
        <el-form-item label="详情"><el-input v-model="formFeature.detail" type="textarea" :rows="3" /></el-form-item>
        <el-form-item label="路由"><el-input v-model="formFeature.route" placeholder="如 /module-menu?module=production" /></el-form-item>
        <el-form-item label="排序"><el-input-number v-model="formFeature.sort" :min="0" /></el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="formFeature.on" active-text="上架" inactive-text="下架" />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button size="small" @click="featureVisible = false">取 消</el-button>
        <el-button size="small" type="primary" @click="saveFeature">保 存</el-button>
      </div>
    </el-dialog>

    <!-- 周期编辑 -->
    <el-dialog :title="formDuration.id ? '编辑周期' : '新增周期'" :visible.sync="durationVisible" width="420px">
      <el-form :model="formDuration" label-width="90px" size="small">
        <el-form-item label="名称" required><el-input v-model="formDuration.name" placeholder="如 30天" /></el-form-item>
        <el-form-item label="时长(秒)" required>
          <el-input-number v-model="formDuration.durationSeconds" :min="3600" style="width:100%" />
          <div style="font-size:12px;color:#909399">≈ {{ Math.round((formDuration.durationSeconds||0)/86400) }} 天</div>
        </el-form-item>
        <el-form-item label="排序"><el-input-number v-model="formDuration.sort" :min="0" /></el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="formDuration.on" active-text="启用" inactive-text="停用" />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button size="small" @click="durationVisible = false">取 消</el-button>
        <el-button size="small" type="primary" @click="saveDuration">保 存</el-button>
      </div>
    </el-dialog>

    <!-- 套餐编辑 -->
    <el-dialog :title="formPlan.id ? '编辑套餐' : '新增套餐'" :visible.sync="planVisible" width="720px" top="6vh">
      <el-form :model="formPlan" label-width="80px" size="small">
        <el-form-item label="名称" required><el-input v-model="formPlan.name" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="formPlan.summary" /></el-form-item>
        <el-form-item label="包含功能" required>
          <el-checkbox-group v-model="formPlan.featureIds">
            <el-checkbox v-for="f in features" :key="f.id" :label="Number(f.id)">{{ f.name }}</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="周期档位" required>
          <div v-for="(d, i) in formPlan.durations" :key="i" style="display:flex; gap:8px; margin-bottom:6px">
            <el-select v-model="d.id" placeholder="周期" style="width:140px" size="small">
              <el-option v-for="dd in durations" :key="dd.id" :label="dd.name" :value="Number(dd.id)" />
            </el-select>
            <el-input-number v-model="d.pricePoints" :min="0" placeholder="积分价" size="small" />
            <el-button size="mini" type="text" style="color:#f56c6c" @click="formPlan.durations.splice(i,1)">删</el-button>
          </div>
          <el-button size="mini" icon="el-icon-plus" @click="formPlan.durations.push({ id: null, pricePoints: 0, status: 10 })">加档位</el-button>
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="formPlan.on" active-text="上架" inactive-text="下架" />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button size="small" @click="planVisible = false">取 消</el-button>
        <el-button size="small" type="primary" @click="savePlan">保 存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  upsertFeature, deleteFeature, findFeatureList,
  upsertDurationOption, deleteDurationOption, findDurationOptions,
  upsertPlan, deletePlan, findPlanList
} from '@/api/marketAdmin'

export default {
  name: 'ShopMarketAdmin',
  data() {
    return {
      activeTab: 'feature',
      loading: false,
      features: [], plans: [], durations: [],
      featureVisible: false, formFeature: {},
      durationVisible: false, formDuration: {},
      planVisible: false, formPlan: {}
    }
  },
  mounted() { this.loadAll() },
  methods: {
    async loadAll() {
      this.loading = true
      try {
        await Promise.all([this.loadFeatures(), this.loadDurations(), this.loadPlans()])
      } finally { this.loading = false }
    },
    async loadFeatures() {
      const r = await findFeatureList({ pageInfo: { page: 1, pageSize: 100 }})
      if (r.code === 200 || r.code === 'Success') this.features = r.list || []
    },
    async loadDurations() {
      const r = await findDurationOptions()
      if (r.code === 200 || r.code === 'Success') this.durations = r.list || []
    },
    async loadPlans() {
      const r = await findPlanList({ pageInfo: { page: 1, pageSize: 100 }})
      if (r.code === 200 || r.code === 'Success') this.plans = r.list || []
    },
    onTab() {
      if (this.activeTab === 'plan') this.loadPlans()
      if (this.activeTab === 'duration') this.loadDurations()
    },
    // ---- 功能区块 ----
    editFeature(row) {
      this.formFeature = row ? {
        id: row.id, code: row.code, name: row.name, summary: row.summary,
        detail: row.detail, route: row.route, sort: row.sort, on: row.status === 10
      } : { code: '', name: '', summary: '', detail: '', route: '', sort: 0, on: true }
      this.featureVisible = true
    },
    async saveFeature() {
      const f = this.formFeature
      const payload = {
        id: f.id || 0, code: f.code, name: f.name, summary: f.summary,
        detail: f.detail, route: f.route, sort: Number(f.sort), status: f.on ? 10 : 20
      }
      const r = await upsertFeature(payload)
      if (r.code === 200 || r.code === 'Success') {
        this.$message.success('已保存'); this.featureVisible = false; this.loadFeatures()
      } else { this.$message.error(r.msg || '保存失败') }
    },
    // ---- 周期 ----
    editDuration(row) {
      this.formDuration = row ? {
        id: row.id, name: row.name, durationSeconds: Number(row.durationSeconds),
        sort: row.sort, on: row.status === 10
      } : { name: '', durationSeconds: 2592000, sort: 0, on: true }
      this.durationVisible = true
    },
    async saveDuration() {
      const d = this.formDuration
      const payload = { id: d.id || 0, name: d.name, durationSeconds: Number(d.durationSeconds), sort: Number(d.sort), status: d.on ? 10 : 20 }
      const r = await upsertDurationOption(payload)
      if (r.code === 200 || r.code === 'Success') {
        this.$message.success('已保存'); this.durationVisible = false; this.loadDurations()
      } else { this.$message.error(r.msg || '保存失败') }
    },
    // ---- 套餐 ----
    editPlan(row) {
      if (row) {
        this.formPlan = {
          id: row.id, name: row.name, summary: row.summary, on: row.status === 10,
          featureIds: (row.featureIds || []).map(Number),
          durations: (row.durations || []).map(d => ({ id: Number(d.id), pricePoints: Number(d.pricePoints), status: 10 }))
        }
      } else {
        this.formPlan = { name: '', summary: '', featureIds: [], durations: [{ id: null, pricePoints: 0, status: 10 }], on: true }
      }
      this.planVisible = true
    },
    async savePlan() {
      const f = this.formPlan
      const payload = {
        id: f.id || 0, name: f.name, summary: f.summary, sort: 0, status: f.on ? 10 : 20,
        featureIds: f.featureIds,
        durations: f.durations.filter(d => d.id && d.pricePoints >= 0)
      }
      const r = await upsertPlan(payload)
      if (r.code === 200 || r.code === 'Success') {
        this.$message.success('已保存'); this.planVisible = false; this.loadPlans()
      } else { this.$message.error(r.msg || '保存失败') }
    },
    // ---- 删除（通用确认）----
    del(apiName, id) {
      const api = { deleteFeature, deletePlan, deleteDurationOption }[apiName]
      this.$confirm('确认删除？', '提示', { type: 'warning' }).then(async() => {
        const r = await api({ id })
        if (r.code === 200 || r.code === 'Success') {
          this.$message.success('已删除')
          if (apiName === 'deleteFeature') this.loadFeatures()
          if (apiName === 'deletePlan') this.loadPlans()
          if (apiName === 'deleteDurationOption') this.loadDurations()
        } else { this.$message.error(r.msg || '删除失败') }
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.shop-market { padding: 16px;
  .page-header { margin-bottom: 16px;
    .page-title h1 { margin: 0; font-size: 20px; }
    .page-title p { margin: 4px 0 0; font-size: 13px; color: #909399; }
  }
  .tab-toolbar { margin-bottom: 12px; }
}
</style>
