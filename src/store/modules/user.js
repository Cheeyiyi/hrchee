
const state ={
  token:null
}
const mutations ={
  setToken(state,token){
    state.token=token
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