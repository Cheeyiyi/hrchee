<template>
  <div class="login-container">
    <div class="logo" />
    <div class="form">
      <h1>登录</h1>
      <el-card shadow="never" class="login-card">
        <!--登录表单-->
        <el-form label-width="0px" ref="form" :rules="loginRules" :model="loginForm">
          <el-form-item prop="mobile"><el-input v-model="loginForm.mobile" placeholder= "请输入手机号码"></el-input></el-form-item>
          <el-form-item prop="password"><el-input v-model="loginForm.password" placeholder= "请输入密码" show-password></el-input></el-form-item>
          <el-form-item prop="isAgreed"><el-checkbox v-model="loginForm.isAgreed">同意用户协议</el-checkbox></el-form-item>
          <el-form-item ><el-button style="width: 300px" type="primary" @click="loginTo">登录</el-button></el-form-item>
          <!--  测试接口-跨域问题复现 -->
          <!-- <el-button @click="textAjax">测试axios</el-button> -->
          测试axios-请求拦截器
          <el-button @click="textAxiosRequest">测试axios</el-button>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
// import { values } from 'mock/user'
import require from '@/utils/request'


export default {
  name: 'Login',
  data(){
    return {
      loginForm:{
        mobile:"",
        password:"",
        isAgreed:false
      },
      loginRules:{
        mobile:[{required:true, message:"请输入手机号码", trigger:'blur'},{pattern:/^1[3-9]\d{9}$/,message:"手机号码格式错误", trigger:'blur'}],
        password:[{required:true,message:"请输入密码",trigger:'blur'},{max:9,min:6,message:'密码长度需在6-8之间',trigger:'blur'}],
        isAgreed:[{validator:(rule,value,callback)=>{value?callback():callback(new Error("请勾选"))}}]
      }
    }  
  },
  methods:{
    loginTo(){
      this.$refs.form.validate((isOK)=>{
        if(isOK){
      //     alert('校验通过')       
      //   }else
      //   alert('校验不通过')   
        this.$store.dispatch('user/tokenAtion',this.loginForm)
        }
      })
    },

    // 测试接口-跨域问题复现
/** 
    textAjax(){
      axios({
        // url:'https://heimahr.itheima.net/api/sys/login',
        url:'/api/sys/login',       //cue-cli配置之后:"http://localhost:9528//api/sys/login"=> "https://heimahr.itheima.net/api/sys/login"
        method:'post',
        data:{
          mobile:'13456789123',
          password:'123456'
        }
      })    
  },
*/  

    // 测试axios-请求拦截器
    /** 
    textAxiosRequest(){
      axios({
        url:'/api/sys/login',       
        method:'post',
        data:{
          mobile:'13456789123',
          password:'123456'
        }
      })    
    },
  */  
    //测试axios-响应拦截器
    /** 
        textAxiosRequest(){
      axios({
        url:'/api/sys/login',       
        method:'post',
        data:{
          mobile:'13456789123',
          password:'123456'     //填一个错误密码（响应是成功的，但是suceess是失败的，看是否有错误信息提示。）
        }
      })    
    },
    */  
}}
</script>

<style lang="scss">
.login-container {
  display: flex;
  align-items: stretch;
  height: 100vh;
  .logo {
    flex: 3;
    background: rgba(38, 72, 176) url(../../assets/common/login_back.png)
      no-repeat center / cover;
    border-top-right-radius: 60px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    padding: 0 100px;
    .icon {
      background: url(../../assets/common/logo.png) no-repeat 70px center /
        contain;
      width: 300px;
      height: 50px;
      margin-bottom: 50px;
    }
    p {
      color: #fff;
      font-size: 18px;
      margin-top: 20px;
      width: 300px;
      text-align: center;
    }
  }
  .form {
    flex: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-left: 176px;
    .el-card {
      border: none;
      padding: 0;
    }
    h1 {
      padding-left: 20px;
      font-size: 24px;
    }
    .el-input {
      width: 350px;
      height: 44px;
      .el-input__inner {
        background: #f4f5fb;
      }
    }
    .el-checkbox {
      color:#606266;
    }
  }
}
</style>
