<template>
  <div class="shop-order">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">
        <h1>商城订单</h1>
        <p>商城订单查询与发货（全租户）</p>
      </div>
      <el-button icon="el-icon-refresh" @click="loadOrders">刷新</el-button>
    </div>

    <el-card class="tab-card">
      <!-- 状态 tab -->
      <el-tabs v-model="activeTab" @tab-click="handleTabClick">
        <el-tab-pane
          v-for="t in tabs"
          :key="t.name"
          :label="t.label"
          :name="t.name"
        />
      </el-tabs>

      <!-- 工具栏 -->
      <div class="tab-toolbar">
        <el-input
          v-model="keyword"
          placeholder="订单号 / 收货人 / 电话"
          prefix-icon="el-icon-search"
          clearable
          style="width: 320px"
          @clear="loadOrders"
          @change="loadOrders"
        />
      </div>

      <!-- 订单表 -->
      <el-table v-loading="loading" :data="orders" style="width: 100%">
        <el-table-column label="订单号" width="200">
          <template slot-scope="{ row }">
            <el-link type="primary" @click="openDetail(row)">{{ row.orderNo }}</el-link>
          </template>
        </el-table-column>
        <el-table-column label="收货人" width="110">
          <template slot-scope="{ row }">{{ snapshotUser(row).name || '-' }}</template>
        </el-table-column>
        <el-table-column label="商品" min-width="220">
          <template slot-scope="{ row }">
            <span>{{ itemsSummary(row) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="实付" width="100" align="right">
          <template slot-scope="{ row }">
            <span style="color: #f56c6c; font-weight: 600">¥{{ row.payAmount.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="支付" width="80">
          <template slot-scope="{ row }">
            <span>{{ row.payStatus === 20 ? payTypeText(row.payType) : '未支付' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template slot-scope="{ row }">
            <el-tag :type="statusTagType(row)" size="small">{{ statusText(row) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="下单时间" width="160">
          <template slot-scope="{ row }">{{ fmtTime(row.createdAt) }}</template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template slot-scope="{ row }">
            <el-button size="mini" type="text" @click="openDetail(row)">详情</el-button>
            <el-button
              v-if="canDeliver(row)"
              size="mini"
              type="text"
              style="color: #67c23a"
              @click="openDeliver(row)"
            >发货</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        style="margin-top: 16px; text-align: right"
        background
        layout="total, prev, pager, next"
        :total="total"
        :page-size="pageSize"
        :current-page.sync="page"
        @current-change="loadOrders"
      />
    </el-card>

    <!-- 详情弹窗 -->
    <el-dialog title="订单详情" :visible.sync="detailVisible" width="720px" top="6vh">
      <div v-if="detail" class="order-detail">
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="订单号">{{ detail.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="statusTagType(detail)" size="small">{{ statusText(detail) }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="下单时间">{{ fmtTime(detail.createdAt) }}</el-descriptions-item>
          <el-descriptions-item label="支付时间">{{ fmtTime(detail.paidAt) }}</el-descriptions-item>
          <el-descriptions-item label="收货人">{{ snapshotUser(detail).name }}</el-descriptions-item>
          <el-descriptions-item label="电话">{{ snapshotUser(detail).phone }}</el-descriptions-item>
          <el-descriptions-item label="地址" :span="2">{{ snapshotUser(detail).region }} {{ snapshotUser(detail).detail }}</el-descriptions-item>
          <el-descriptions-item label="买家留言" :span="2">{{ detail.buyerRemark || '-' }}</el-descriptions-item>
          <el-descriptions-item v-if="detail.deliveryStatus === 20" label="快递" :span="2">
            {{ detail.expressCompany }} {{ detail.expressNo }}（{{ fmtTime(detail.deliveredAt) }} 发出）
          </el-descriptions-item>
        </el-descriptions>

        <el-table :data="detailItems" size="mini" style="margin-top: 12px">
          <el-table-column label="商品" min-width="200">
            <template slot-scope="{ row }">{{ snapshotItem(row).productName || ('SKU ' + row.skuId) }}</template>
          </el-table-column>
          <el-table-column label="规格" min-width="120">
            <template slot-scope="{ row }">{{ snapshotItem(row).spec || '-' }}</template>
          </el-table-column>
          <el-table-column label="单价" width="90" align="right">
            <template slot-scope="{ row }">¥{{ row.unitPrice.toFixed(2) }}</template>
          </el-table-column>
          <el-table-column label="数量" width="70" align="center">
            <template slot-scope="{ row }">{{ Number(row.quantity) }}</template>
          </el-table-column>
          <el-table-column label="小计" width="100" align="right">
            <template slot-scope="{ row }">¥{{ row.totalAmount.toFixed(2) }}</template>
          </el-table-column>
        </el-table>

        <div class="amount-summary">
          <span>商品总额 ¥{{ detail.totalAmount.toFixed(2) }}</span>
          <span>优惠 -¥{{ detail.discountAmount.toFixed(2) }}</span>
          <span>实付 <b style="color: #f56c6c">¥{{ detail.payAmount.toFixed(2) }}</b></span>
        </div>
      </div>
    </el-dialog>

    <!-- 发货弹窗 -->
    <el-dialog title="订单发货" :visible.sync="deliverVisible" width="420px">
      <div v-if="deliverOrder" style="margin-bottom: 12px; color: #909399; font-size: 13px">
        {{ deliverOrder.orderNo }} · ¥{{ deliverOrder.payAmount.toFixed(2) }}
      </div>
      <el-form label-width="80px" size="small">
        <el-form-item label="快递公司" required>
          <el-select v-model="deliverForm.expressCompany" filterable allow-create style="width: 100%" placeholder="选择或输入">
            <el-option v-for="c in expressCompanies" :key="c" :label="c" :value="c" />
          </el-select>
        </el-form-item>
        <el-form-item label="快递单号" required>
          <el-input v-model="deliverForm.expressNo" placeholder="快递单号" />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button size="small" @click="deliverVisible = false">取 消</el-button>
        <el-button size="small" type="primary" :loading="deliverSubmitting" @click="submitDeliver">确认发货</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { findShopOrderListAdmin, getShopOrderDetailAdmin, deliverShopOrder } from '@/api/shopService'

// 状态 tab：(name, label, orderStatus, payStatus, deliveryStatus)
const TAB_DEFS = [
  { name: 'all', label: '全部', orderStatus: 0, payStatus: 0, deliveryStatus: 0 },
  { name: 'unpaid', label: '待支付', orderStatus: 10, payStatus: 10, deliveryStatus: 0 },
  { name: 'undelivered', label: '待发货', orderStatus: 10, payStatus: 20, deliveryStatus: 10 },
  { name: 'delivered', label: '待收货', orderStatus: 10, payStatus: 0, deliveryStatus: 20 },
  { name: 'completed', label: '已完成', orderStatus: 30, payStatus: 0, deliveryStatus: 0 },
  { name: 'cancelled', label: '已取消', orderStatus: 20, payStatus: 0, deliveryStatus: 0 }
]

const EXPRESS_COMPANIES = ['顺丰速运', '中通快递', '圆通速递', '韵达快递', '申通快递', '极兔速递', '京东物流', '德邦物流', 'EMS']

export default {
  name: 'ShopOrder',
  data() {
    return {
      tabs: TAB_DEFS,
      activeTab: 'all',
      keyword: '',
      orders: [],
      total: 0,
      page: 1,
      pageSize: 20,
      loading: false,
      // 详情
      detailVisible: false,
      detail: null,
      detailItems: [],
      // 发货
      deliverVisible: false,
      deliverOrder: null,
      deliverSubmitting: false,
      deliverForm: { expressCompany: '顺丰速运', expressNo: '' },
      expressCompanies: EXPRESS_COMPANIES
    }
  },
  mounted() {
    this.loadOrders()
  },
  methods: {
    currentTab() {
      return TAB_DEFS.find(t => t.name === this.activeTab) || TAB_DEFS[0]
    },
    handleTabClick() {
      this.page = 1
      this.loadOrders()
    },
    async loadOrders() {
      this.loading = true
      try {
        const t = this.currentTab()
        const res = await findShopOrderListAdmin({
          orderStatus: t.orderStatus,
          payStatus: t.payStatus,
          deliveryStatus: t.deliveryStatus,
          keyword: this.keyword,
          pageInfo: { page: this.page, pageSize: this.pageSize }
        })
        if (res.code === 200 || res.code === 'Success') {
          this.orders = res.list || []
          this.total = Number(res.total || 0)
        } else {
          this.$message.error(res.message || res.msg || '查询失败')
        }
      } catch (e) {
        this.$message.error('查询失败：' + (e.message || e))
      } finally {
        this.loading = false
      }
    },
    // —— 详情 ——
    async openDetail(row) {
      try {
        const res = await getShopOrderDetailAdmin({ orderNo: row.orderNo })
        if (res.code === 200 || res.code === 'Success') {
          this.detail = res.order
          this.detailItems = (res.order && res.order.items) || []
          this.detailVisible = true
        } else {
          this.$message.error(res.message || res.msg || '详情加载失败')
        }
      } catch (e) {
        this.$message.error('详情加载失败')
      }
    },
    // —— 发货 ——
    canDeliver(row) {
      return row.orderStatus === 10 && row.payStatus === 20 && row.deliveryStatus === 10
    },
    openDeliver(row) {
      this.deliverOrder = row
      this.deliverForm = { expressCompany: '顺丰速运', expressNo: '' }
      this.deliverVisible = true
    },
    async submitDeliver() {
      if (!this.deliverForm.expressCompany || !this.deliverForm.expressNo) {
        this.$message.warning('请填写快递公司和单号')
        return
      }
      this.deliverSubmitting = true
      try {
        const res = await deliverShopOrder({
          orderNo: this.deliverOrder.orderNo,
          expressCompany: this.deliverForm.expressCompany,
          expressNo: this.deliverForm.expressNo
        })
        if (res.code === 200 || res.code === 'Success') {
          this.$message.success('发货成功')
          this.deliverVisible = false
          this.loadOrders()
        } else {
          this.$message.error(res.message || res.msg || '发货失败')
        }
      } catch (e) {
        this.$message.error('发货失败：' + (e.message || e))
      } finally {
        this.deliverSubmitting = false
      }
    },
    // —— 展示辅助 ——
    snapshotUser(row) {
      return this.parseJson(row.snapshotUser)
    },
    snapshotItem(item) {
      return this.parseJson(item.listingSnapshot)
    },
    parseJson(raw) {
      if (!raw) return {}
      try {
        return typeof raw === 'string' ? JSON.parse(raw) : raw
      } catch (e) {
        return {}
      }
    },
    itemsSummary(row) {
      const items = row.items || []
      if (items.length === 0) return '-'
      const first = this.snapshotItem(items[0]).productName || ('SKU ' + items[0].skuId)
      const qty = items.reduce((s, it) => s + Number(it.quantity), 0)
      return items.length === 1 ? `${first} ×${qty}` : `${first} 等${items.length}件 ×${qty}`
    },
    statusText(row) {
      if (row.orderStatus === 20) return '已取消'
      if (row.orderStatus === 21) return '待取消审核'
      if (row.orderStatus === 30) return '已完成'
      if (row.payStatus === 10) return '待支付'
      if (row.deliveryStatus === 10) return '待发货'
      return '待收货'
    },
    statusTagType(row) {
      if (row.orderStatus === 20) return 'info'
      if (row.orderStatus === 21) return 'danger'
      if (row.orderStatus === 30) return 'success'
      if (row.payStatus === 10) return 'warning'
      return 'primary'
    },
    payTypeText(payType) {
      return payType === 10 ? '余额' : payType === 20 ? '微信' : '-'
    },
    fmtTime(t) {
      if (!t) return '-'
      return String(t).replace('T', ' ').replace(/[+Z].*$/, '').replace(/\.\d+$/, '')
    }
  }
}
</script>

<style lang="scss" scoped>
.shop-order {
  padding: 16px;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    .page-title {
      h1 {
        margin: 0;
        font-size: 20px;
      }
      p {
        margin: 4px 0 0;
        font-size: 13px;
        color: #909399;
      }
    }
  }

  .tab-toolbar {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 12px;
  }
}

.order-detail {
  .amount-summary {
    margin-top: 12px;
    display: flex;
    justify-content: flex-end;
    gap: 16px;
    font-size: 13px;
    color: #606266;
  }
}
</style>
