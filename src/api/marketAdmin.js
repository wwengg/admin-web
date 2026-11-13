import request from '@/utils/request'
import protoShop from '@/proto/shop.js'

// 功能市场管理 + 用户资产管理（upms MarketAdmin / AccountAdmin）
// bundle：shop.js（pbcommon / pbMarket / pbAccount 命名空间）

// ===== 功能区块 =====
export function upsertFeature(data) {
  var buffer = protoShop.pbMarket.FeatureModel.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/upsertFeature', method: 'post', buffer, pb: 'pbMarket.FeatureReply' })
}
export function deleteFeature(data) {
  var buffer = protoShop.pbcommon.IdArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/deleteFeature', method: 'post', buffer, pb: 'pbcommon.CommonResult' })
}
export function findFeatureList(data) {
  var buffer = protoShop.pbMarket.FindFeatureListArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/findFeatureList', method: 'post', buffer, pb: 'pbMarket.FeatureListReply' })
}

// ===== 周期字典 =====
export function upsertDurationOption(data) {
  var buffer = protoShop.pbMarket.DurationOptionModel.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/upsertDurationOption', method: 'post', buffer, pb: 'pbMarket.DurationReply' })
}
export function deleteDurationOption(data) {
  var buffer = protoShop.pbcommon.IdArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/deleteDurationOption', method: 'post', buffer, pb: 'pbcommon.CommonResult' })
}
export function findDurationOptions() {
  var buffer = new protoShop.pbcommon.Empty().finish().slice().buffer
  return request({ url: '/v2/marketAdmin/findDurationOptions', method: 'post', buffer, pb: 'pbMarket.DurationListReply' })
}

// ===== 套餐 =====
export function upsertPlan(data) {
  var buffer = protoShop.pbMarket.PlanModel.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/upsertPlan', method: 'post', buffer, pb: 'pbMarket.PlanReply' })
}
export function deletePlan(data) {
  var buffer = protoShop.pbcommon.IdArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/deletePlan', method: 'post', buffer, pb: 'pbcommon.CommonResult' })
}
export function findPlanList(data) {
  var buffer = protoShop.pbMarket.FindPlanListArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/findPlanList', method: 'post', buffer, pb: 'pbMarket.PlanListReply' })
}

// ===== 订阅管理 =====
export function adminGrantSubscription(data) {
  var buffer = protoShop.pbMarket.AdminGrantSubscriptionArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/adminGrantSubscription', method: 'post', buffer, pb: 'pbMarket.ConfirmSubscribeReply' })
}
export function adminListSubscriptions(data) {
  var buffer = protoShop.pbMarket.AdminListSubscriptionsArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/marketAdmin/adminListSubscriptions', method: 'post', buffer, pb: 'pbMarket.FindMySubscriptionsReply' })
}

export function cancelSubscription(data) {
  var buffer = protoShop.pbMarket.CancelSubscriptionArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/market/cancelSubscription', method: 'post', buffer, pb: 'pbcommon.CommonResult' })
}

// ===== 用户资产（AccountAdmin）=====
export function findAccountList(data) {
  var buffer = protoShop.pbAccount.FindAccountListArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/accountAdmin/findAccountList', method: 'post', buffer, pb: 'pbAccount.FindAccountListReply' })
}
export function adjustBalance(data) {
  var buffer = protoShop.pbAccount.AdjustBalanceArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/accountAdmin/adjustBalance', method: 'post', buffer, pb: 'pbAccount.AccountReply' })
}
export function findTransactionListAdmin(data) {
  var buffer = protoShop.pbAccount.FindTxListAdminArgs.encode(data).finish().slice().buffer
  return request({ url: '/v2/accountAdmin/findTransactionListAdmin', method: 'post', buffer, pb: 'pbAccount.FindMyTxsReply' })
}
