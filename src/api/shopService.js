import request from '@/utils/request'
import protoShop from '@/proto/shop.js'

// shop 商城运营域（管理端，G5）
// 后端：work/server/shop（ShopService）；proto：common/proto/pbShop
// spec: docs/specs/shop-golang-flutter.md

// 订单管理页列表（状态/支付过滤 + 关键字）
export function findShopOrderListAdmin(data) {
  var buffer = protoShop.pbShop.FindShopOrderListAdminArgs.encode(data).finish().slice().buffer
  return request({
    url: '/v2/shopService/findShopOrderListAdmin',
    method: 'post',
    buffer,
    pb: 'pbShop.FindShopOrderListReply'
  })
}

// 订单详情（含商品行）
export function getShopOrderDetailAdmin(data) {
  var buffer = protoShop.pbShop.GetShopOrderDetailArgs.encode(data).finish().slice().buffer
  return request({
    url: '/v2/shopService/getShopOrderDetailAdmin',
    method: 'post',
    buffer,
    pb: 'pbShop.GetShopOrderDetailReply'
  })
}

// 发货（填快递公司/单号；待取消单后端会拒）
export function deliverShopOrder(data) {
  var buffer = protoShop.pbShop.DeliverShopOrderArgs.encode(data).finish().slice().buffer
  return request({
    url: '/v2/shopService/deliverShopOrder',
    method: 'post',
    buffer,
    pb: 'pbShop.DeliverShopOrderReply'
  })
}
