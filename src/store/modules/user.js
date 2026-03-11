import Cookies from "js-cookie"
import {getToken,setToken,removeToken} from '@/utils/auth'
const state ={
  // token:null
  token:getToken()  //从缓存中读取初始值
}
const mutations ={
  setToken(state,token){
    state.token=token
    setToken(token)  // 将token值存入缓存  
  },
  removeToken(state){
      state.token=null  //删除Vue的token
      removeToken()
     }
}
const actions  ={
  tokenAtion(context,n){
    //loginForm传递给参数n。调用接口，与参数n执行逻辑，生成token(假设为123)。调用mutation方法，将调接口获取到的token传递赋值更新。
    console.log(n)
    context.commit('setToken','123')
    console.log(state.token)
  }
}

export default{
  namespaced: true,
  state,
  mutations,
  actions 
}