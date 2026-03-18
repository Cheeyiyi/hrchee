/**
 * 导入ruoter
 * 创建axios实例
 * 导出实例
 * 
 * axios实例的基础配置：基地址/超时时间
 * 请求拦截器
 * 响应拦截器
 * 
 * 
 * 1.请求拦截器
 * 成功return config，注入token
 * 失败return promise.reject(错误信息)，页面提示错误信息
 * 
 * 注入token
 * 导入：import store from "@/store"
 * 判断token：store.getters.token
 * 注入token：config.heard.Xxxx()
 * 
 * 
 * 2.响应拦截器
 * 成功return respond.data.data
 * 失败return promise.reject(错误信息)
 * 
 * 解构赋值 const {a,b,c} = 对象 
 * a:a ===>a
 * 
 * 判断success状态
 * 成功：return data
 * 失败：同↓
 * 
 * 提示错误信息
 * 按需导入：import {Message} from element-ui
 * 使用：Message({type:'error', message:error.message})
 * return promise.reject(error)
 * 
 * 
 * ps：
 * 导入VUEX:store中注册了getter中映射了存储在modules/user.js中的token
 * 判断token是否存在
 * 【有】token注入请求头中（请求头格式按接口文档书写）
 * 【无】说明用户尚未登录
 * 
 * elementUI有一个massage可以提供信息，按需导入
 * 
 */

/** 
import router from "@/router";
const service = create.router(
  {
    baseURL:'./api',
    setTimeout:10000
  }
)
*/
import {Message} from element-ui
import store from "@/store"
import Axios from "axios"

//创建axios实例
const service =Axios.create(
  {
    baseURL:'/api',
    timeout:10000
  }
)

//请求拦截器
service.interceptors.request.use((config)=>{
  if (store.getters.token){
    //token注入请求头
    // config.heard(store.getters.token)
    config.headers.Authorization = `Bearer ${store.getters.token}`
  }
  return config
}, (error)=>{
  return Promise.reject(error)
})



//响应拦截器
service.interceptors.response.use((response)=>{
  const {data, message, success} = response.data
  if(success){
    return response.data
  }else{
    Message({type:'error', message:message})
    return Promise.reject(new Error(message))
  }
}, (error)=>{
  Message({
    type:'error',
    message:error.message
  })
  return Promise.reject(error)
})

export default service