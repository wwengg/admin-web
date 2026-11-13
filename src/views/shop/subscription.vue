<template>
  <div class="shop-subscription">
    <div class="page-header">
      <div class="page-title"><h1>订阅管理</h1><p>全组织订阅查询 / 手动开通 / 取消</p></div>
      <el-button type="primary" icon="el-icon-plus" @click="openGrant">手动开通</el-button>
    </div>

    <el-card class="tab-card">
      <div class="tab-toolbar">
        <span style="color:#909399;font-size:13px">组织 ID：</span>
        <el-input
          v-model="companyId"
          placeholder="留空=全部"
          clearable
          style="width:160px"
          @clear="load"
          @change="load"
        />
        <el-select v-model="status" style="width:120px" @change="load">
          <el-option label="全部状态" :value="0" />
          <el-option label="生效中" :value="1" />
          <el-option label="已到期" :value="2" />
          <el-option label="已取消" :value="3" />
        </el-select>
        <el-button icon="el-icon-refresh" @click="load">刷新</el-button>
      </div>

      <el-table v-loading="loading" :data="list" size="mini" style="width:100%">
        <el-table-column label="组织" width="90">
          <template slot-scope="{ row }">{{ row.companyId }}</template>
        </el-table-column>
        <el-table-column label="套餐" width="150">
          <template slot-scope="{ row }">{{ planName(row.planId) }}</template>
        </el-table-column>
        <el-table-column label="功能" min-width="180">
          <template slot-scope="{ row }">{{ (row.featureCodes || '').split(',').join('、') }}</template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template slot-scope="{ row }">
            <el-tag size="mini" :type="row.status === 1 ? 'success' : row.status === 2 ? 'warning' : 'info'">
              {{ ['','生效中','已到期','已取消'][row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="开始" width="160">
          <template slot-scope="{ row }">{{ fmtTime(row.startAt) }}</template>
        </el-table-column>
        <el-table-column label="到期" width="160">
          <template slot-scope="{ row }">{{ fmtTime(row.endAt) }}</template>
        </el-table-column>
        <el-table-column label="来源" width="80">
          <template slot-scope="{ row }">{{ ['', '管理员', '换购', '续费'][row.source] || '-' }}</template>
        </el-table-column>
        <el-table-column label="操作" width="140">
          <template slot-scope="{ row }">
            <el-button size="mini" type="text" @click="openGrant(row.companyId)">续期</el-button>
            <el-button v-if="row.status === 1" size="mini" type="text" style="color:#f56c6c" @click="cancel(row)">取消</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        style="margin-top: 16px; text-align: right"
        background
        layout="total, prev, pager, next"
        :total="total"
        :page-size="pageSize"
        :current-page.sync="page"
        @current-change="load"
      />
    </el-card>

    <!-- 手动开通/续期 -->
    <el-dialog title="手动开通/续期" :visible.sync="grantVisible" width="440px">
      <el-form label-width="90px" size="small">
        <el-form-item label="组织ID" required>
          <el-input-number v-model="grantForm.companyId" :min="1" style="width:100%" />
        </el-form-item>
        <el-form-item label="套餐" required>
          <el-select v-model="grantForm.planId" style="width:100%" @change="loadPlans">
            <el-option v-for="p in plans" :key="p.id" :label="p.name" :value="Number(p.id)" />
          </el-select>
        </el-form-item>
        <el-form-item label="周期档位" required>
          <el-select v-model="grantForm.durationId" style="width:100%">
            <el-option v-for="d in grantDurations" :key="d.id" :label="d.name" :value="Number(d.id)" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注"><el-input v-model="grantForm.remark" /></el-form-item>
      </el-form>
      <div style="font-size:12px;color:#909399;margin-bottom:8px">赠送开通不扣除任何积分</div>
      <div slot="footer">
        <el-button size="small" @click="grantVisible = false">取 消</el-button>
        <el-button size="small" type="primary" :loading="granting" @click="submitGrant">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { adminGrantSubscription, adminListSubscriptions, findPlanList, cancelSubscription } from '@/api/marketAdmin'

export default {
  name: 'ShopSubscriptionAdmin',
  data() {
    return {
      companyId: '', status: 0,
      list: [], total: 0, page: 1, pageSize: 20, loading: false,
      plans: [],
      grantVisible: false, granting: false,
      grantForm: { companyId: 1, planId: null, durationId: null, remark: '运营开通' }
    }
  },
  computed: {
    grantDurations() {
      const p = this.plans.find(x => Number(x.id) === this.grantForm.planId)
      return p ? p.durations || [] : []
    }
  },
  mounted() { this.load() },
  methods: {
    planName(planId) {
      const p = this.plans.find(x => Number(x.id) === Number(planId))
      return p ? p.name : ('套餐 ' + planId)
    },
    async load() {
      this.loading = true
      try {
        const res = await adminListSubscriptions({
          companyId: Number(this.companyId) || 0,
          status: this.status,
          pageInfo: { page: this.page, pageSize: this.pageSize }
        })
        if (res.code === 200 || res.code === 'Success') {
          this.list = res.list || []
        } else { this.$message.error(res.msg || '查询失败') }
      } finally { this.loading = false }
    },
    openGrant(companyId) {
      this.grantForm = { companyId: companyId || 1, planId: null, durationId: null, remark: '运营开通' }
      // 预载套餐
      findPlanList({ pageInfo: { page: 1, pageSize: 100 }}).then(r => {
        if (r.code === 200 || r.code === 'Success') this.plans = (r.list || []).filter(p => p.status === 10)
      })
      this.grantVisible = true
    },
    async loadPlans() {
      const r = await findPlanList({ pageInfo: { page: 1, pageSize: 100 }})
      if (r.code === 200 || r.code === 'Success') this.plans = (r.list || []).filter(p => p.status === 10)
    },
    async submitGrant() {
      if (!this.grantForm.planId || !this.grantForm.durationId) {
        this.$message.warning('请选择套餐与周期'); return
      }
      this.granting = true
      try {
        const r = await adminGrantSubscription(this.grantForm)
        if (r.code === 200 || r.code === 'Success') {
          this.$message.success('开通成功，到期 ' + r.subscription.endAt)
          this.grantVisible = false
          this.load()
        } else { this.$message.error(r.msg || '开通失败') }
      } finally { this.granting = false }
    },
    cancel(row) {
      this.$confirm('确认取消该订阅？（数据保留，不退积分）', '提示', { type: 'warning' }).then(async() => {
        const r = await cancelSubscription({ id: row.id })
        if (r.code === 200 || r.code === 'Success') { this.$message.success('已取消'); this.load() }
      }).catch(() => {})
    },
    fmtTime(t) {
      if (!t) return '-'
      return String(t).replace('T', ' ').replace(/[+Z].*$/, '').replace(/\.\d+$/, '')
    }
  }
}
</script>

<style lang="scss" scoped>
.shop-subscription { padding: 16px;
  .page-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;
    .page-title h1 { margin:0; font-size:20px; }
    .page-title p { margin:4px 0 0; font-size:13px; color:#909399; }
  }
  .tab-toolbar { display:flex; gap:10px; align-items:center; margin-bottom:12px; }
}
</style>
