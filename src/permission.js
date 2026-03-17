/**
 * 
 * 【主页权限验证】day02-9
 * 1.路由守卫(引入，前置，后置，3参数，放过)
 * 2.进度条（引入，样式引入，开启，关闭）
 * 
 * 3.判断toke（引入，if判断=》store.getters.token存在，执行逻辑）
 * 【有】
 * 4.判断页面（if判断=》to.path==='xxx'执行逻辑[跳转/放过]）
 * 5.跳转页面 next('/') 手动关闭进度条
 * 6.放过页面 next()    默认走后置守卫
 * 【无】
 * 7.白名单
 * 4.判断页面
 * 5.跳转页面
 * 6.放过页面
 */

import router from "./router";
import nProgress from "nprogress";
import 'nprogress/nprogress.css'
import store from "./store";

const whileList = ['/404', '/login']

router.beforeEach((to, from, next)=>{
  nProgress.start
  if(store.getters.token){
    if(to.path==='/login'){
      next('/')
      nProgress.done
    }else{
      next()
    }

  }else{
    if(whileList.includes(to.path)){
      next()
    }else{
      next('/login')
      nProgress.done
    }
  }
})


router.afterEach((to, from, next)=>{
  nProgress.done 
})