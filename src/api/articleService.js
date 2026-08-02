import request from '@/utils/request'
import protoArticle from '@/proto/pbarticle.js'

// ==================== cms 文章管理 ====================
// 注：pbarticle 的 JS 绑定由 pbjs 基于 common/proto/pbarticle 生成（src/proto/pbarticle.js）。
// 文章列表/详情走 cms Article 服务；关联产品走 cms ArticleProductService。

// 文章列表（分页）
export function findArticleList(data) {
  var buffer = protoArticle.pbarticle.FindArticleArgs.encode(data).finish().slice().buffer
  return request({
    url: '/v2/article/findArticleList',
    method: 'post',
    buffer,
    pb: 'pbarticle.FindArticleReply'
  })
}

// ==================== 文章-产品关联（ArticleProductService） ====================

// 文章已关联的产品列表（回填用，返回带 productName 等 enriched 字段）
export function listProductsByArticle(data) {
  var buffer = protoArticle.pbarticle.ListProductsByArticleArgs.encode(data).finish().slice().buffer
  return request({
    url: '/v2/articleProductService/listProductsByArticle',
    method: 'post',
    buffer,
    pb: 'pbarticle.ArticleProductListReply'
  })
}

// 保存关联（以文章为视角，全量覆盖）
export function bindArticleProducts(data) {
  var buffer = protoArticle.pbarticle.BindArticleProductsArgs.encode(data).finish().slice().buffer
  return request({
    url: '/v2/articleProductService/bindArticleProducts',
    method: 'post',
    buffer,
    pb: 'pbcommon.CommonResult'
  })
}
