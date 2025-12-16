"use client";

import React from "react";
import CommonInput from "@/components/CommonInput";
import CommoncheckBox from "@/components/CommoncheckBox";
import CommonButton from "@/components/CommonButton";

import { object, string } from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

let loginSchema = object({
  email: string().email().required("Email is required"),
  password: string()
    .min(8, "Password must be 8 characters long")
    .matches(/[0-9]/, "Password requires a number")
    .matches(/[a-z]/, "Password requires a lowercase letter")
    .matches(/[A-Z]/, "Password requires an uppercase letter")
    .matches(/[^\w]/, "Password requires a symbol"),
});

// let user = await userSchema.validate(await fetchUser());

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
        resolver: yupResolver(loginSchema), // Pass the Yup schema here
      });

 const onSubmit=(data:any)=>{
    console.log("data---",data)
 }

  
  return (
    <div className="flex justify-center items-center flex-col h-screen">
      <div className="border p-10 flex justify-center items-center flex-col">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h3>Login</h3>
          <CommonInput label="email" variant="standard" validations={register("email")} error={errors.email} helperText={errors?.email?.message}/>
  

          <CommonInput label="password" variant="standard" validations={register("password")} error={errors.password} helperText={errors?.password?.message}/>

          <CommoncheckBox />
          <CommonButton variant="contained" type="submit" />
        </form>
      </div>
    </div>
  );
};

export default Login;
