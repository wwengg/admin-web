<template>
  <div class="shop-wallet">
    <div class="page-header">
      <div class="page-title"><h1>钱包管理</h1><p>用户资产查询与积分调整（积分调整仅超管）</p></div>
    </div>

    <el-card class="tab-card">
      <div class="tab-toolbar">
        <el-input
          v-model="keyword"
          placeholder="用户 ID"
          clearable
          style="width: 260px"
          @clear="loadAccounts"
          @change="loadAccounts"
        />
        <el-button icon="el-icon-refresh" @click="loadAccounts">刷新</el-button>
        <el-button type="primary" icon="el-icon-present" @click="openAdjust(null)">给用户发积分</el-button>
      </div>

      <el-table v-loading="loading" :data="accounts" style="width: 100%">
        <el-table-column label="用户ID" width="110">
          <template slot-scope="{ row }">{{ row.userId }}</template>
        </el-table-column>
        <el-table-column label="组织" width="90">
          <template slot-scope="{ row }">{{ row.companyId }}</template>
        </el-table-column>
        <el-table-column label="余额" width="120" align="right">
          <template slot-scope="{ row }">¥{{ Number(row.balance).toFixed(2) }}</template>
        </el-table-column>
        <el-table-column label="积分" width="110" align="right">
          <template slot-scope="{ row }">{{ row.points }}</template>
        </el-table-column>
        <el-table-column label="更新时间" width="170">
          <template slot-scope="{ row }">{{ fmtTime(row.updatedAt) }}</template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template slot-scope="{ row }">
            <el-button size="mini" type="text" @click="openAdjust(row, 1)">加积分</el-button>
            <el-button size="mini" type="text" @click="openAdjust(row, -1)">扣积分</el-button>
            <el-button size="mini" type="text" @click="openTx(row)">流水</el-button>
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
        @current-change="loadAccounts"
      />
    </el-card>

    <!-- 调账弹窗 -->
    <el-dialog title="积分调整" :visible.sync="adjustVisible" width="400px">
      <div v-if="adjustTarget" style="margin-bottom: 12px; color: #909399; font-size: 13px">
        用户 {{ adjustTarget.userId }}（当前 {{ adjustTarget.points }} 分）
      </div>
      <el-form label-width="80px" size="small">
        <el-form-item v-if="!adjustTarget" label="用户ID" required>
          <el-input-number v-model="manualUserId" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="变动" required>
          <el-input-number v-model="adjustAmount" style="width: 100%" />
          <div style="font-size: 12px; color: #909399">正数=增加，负数=扣减</div>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="adjustRemark" placeholder="如：内测赠送" />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button size="small" @click="adjustVisible = false">取 消</el-button>
        <el-button size="small" type="primary" :loading="adjusting" @click="submitAdjust">确 定</el-button>
      </div>
    </el-dialog>

    <!-- 流水弹窗（余额/积分 tab 切换） -->
    <el-dialog title="资产流水" :visible.sync="txVisible" width="760px" top="6vh">
      <el-radio-group v-model="txTab" size="mini" style="margin-bottom: 10px" @change="onTxTab">
        <el-radio-button label="balance">余额流水</el-radio-button>
        <el-radio-button label="points">积分流水</el-radio-button>
      </el-radio-group>
      <el-table v-loading="txLoading" :data="txList" size="mini" style="width: 100%">
        <el-table-column label="时间" width="160">
          <template slot-scope="{ row }">{{ fmtTime(row.createdAt) }}</template>
        </el-table-column>
        <el-table-column label="变动" width="100" align="right">
          <template slot-scope="{ row }">
            <span :style="txAmount(row) >= 0 ? 'color:#67c23a' : 'color:#f56c6c'">
              {{ txAmount(row) >= 0 ? '+' : '' }}{{ txText(row) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="余额" width="100" align="right">
          <template slot-scope="{ row }">{{ txAfter(row) }}</template>
        </el-table-column>
        <el-table-column label="说明" min-width="220">
          <template slot-scope="{ row }">{{ row.remark || row.bizType }}</template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import { findAccountList, findTransactionListAdmin } from '@/api/marketAdmin'
import protoPoints from '@/proto/pbPoints.js'
import request from '@/utils/request'

export default {
  name: 'ShopWallet',
  data() {
    return {
      keyword: '', accounts: [], total: 0, page: 1, pageSize: 20, loading: false,
      adjustVisible: false, adjustTarget: null, adjustAmount: 100, adjusting: false,
      adjustRemark: '运营调整', manualUserId: null,
      txVisible: false, txList: [], txLoading: false, txUserId: 0, txTab: 'balance'
    }
  },
  mounted() { this.loadAccounts() },
  methods: {
    async loadAccounts() {
      this.loading = true
      try {
        const res = await findAccountList({
          keyword: this.keyword,
          pageInfo: { page: this.page, pageSize: this.pageSize }
        })
        if (res.code === 200 || res.code === 'Success') {
          this.accounts = res.list || []
          this.total = Number(res.total || 0)
        } else {
          this.$message.error(res.msg || '查询失败')
        }
      } catch (e) { this.$message.error('查询失败：' + (e.message || e)) } finally { this.loading = false }
    },
    // openAdjust：row=null 时为「直接按用户ID发积分」（AdjustPoints 自动建账户）
    openAdjust(row, sign) {
      this.adjustTarget = row
      this.manualUserId = row ? Number(row.userId) : null
      this.adjustAmount = sign * 100
      this.adjustVisible = true
    },
    async submitAdjust() {
      const uid = this.adjustTarget ? Number(this.adjustTarget.userId) : this.manualUserId
      if (!uid) { this.$message.warning('请填写用户ID'); return }
      if (!this.adjustAmount) { this.$message.warning('变动值不能为 0'); return }
      this.adjusting = true
      try {
        const buffer = protoPoints.pbPoints.AdjustPointsArgs.encode({
          companyId: this.adjustTarget ? Number(this.adjustTarget.companyId) : 1,
          userId: uid,
          amount: this.adjustAmount,
          bizType: 'manual',
          description: this.adjustRemark || '运营调整'
        }).finish().slice().buffer
        const res = await request({
          url: '/v2/points/adjustPoints', method: 'post', buffer,
          pb: 'pbPoints.PointsAccountReply'
        })
        if (res.code === 200 || res.code === 'Success') {
          this.$message.success('调整成功')
          this.adjustVisible = false
          this.loadAccounts()
        } else {
          this.$message.error(res.msg || '调整失败')
        }
      } catch (e) {
        this.$message.error('调整失败：' + (e.message || e))
      } finally { this.adjusting = false }
    },
    // 流水弹窗（tab 切换：余额→wallet_transactions / 积分→points_transactions）
    openTx(row) {
      this.txUserId = Number(row.userId)
      this.txTab = 'balance'
      this.txVisible = true
      this.loadTx()
    },
    onTxTab(tab) {
      if (tab === 'points') this.loadPointsTx()
      else this.loadTx()
    },
    async loadTx() {
      this.txLoading = true
      try {
        const res = await findTransactionListAdmin({
          userId: this.txUserId,
          pageInfo: { page: 1, pageSize: 50 }
        })
        this.txList = res.list || []
      } catch (e) {
        this.$message.error('流水查询失败')
      } finally { this.txLoading = false }
    },
    // 积分流水（Points.FindPointsTransactionList，统一为流水行形状）
    async loadPointsTx() {
      this.txLoading = true
      try {
        const buffer = protoPoints.pbPoints.FindPointsTxListArgs.encode({
          userId: this.txUserId,
          pageInfo: { page: 1, pageSize: 50 }
        }).finish().slice().buffer
        const res = await request({
          url: '/v2/points/findPointsTransactionList', method: 'post', buffer,
          pb: 'pbPoints.FindPointsTxListReply'
        })
        if (res.code === 200 || res.code === 'Success') {
          this.txList = (res.list || []).map(t => ({
            createdAt: t.createdAt,
            pointsAmount: t.amount,
            pointsAfter: t.balanceAfter,
            bizType: t.bizType,
            remark: t.description
          }))
        }
      } catch (e) {
        this.$message.error('流水查询失败')
      } finally { this.txLoading = false }
    },
    txAmount(row) {
      return this.txTab === 'points'
        ? Number(row.pointsAmount) : Number(row.amount)
    },
    txText(row) {
      const v = this.txAmount(row)
      return this.txTab === 'points' || v !== 0
        ? Math.abs(v).toString() : v.toString()
    },
    txAfter(row) {
      return this.txTab === 'points'
        ? Number(row.pointsAfter) : Number(row.balanceAfter).toFixed(2)
    },
    fmtTime(t) {
      if (!t) return '-'
      return String(t).replace('T', ' ').replace(/[+Z].*$/, '').replace(/\.\d+$/, '')
    }
  }
}
</script>

<style lang="scss" scoped>
.shop-wallet {
  padding: 16px;
  .page-header { margin-bottom: 16px;
    .page-title h1 { margin: 0; font-size: 20px; }
    .page-title p { margin: 4px 0 0; font-size: 13px; color: #909399; }
  }
  .tab-toolbar { display: flex; justify-content: flex-end; gap: 10px; margin-bottom: 12px; }
}
</style>
