import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

type RegisterData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = yup.object({
  username: yup.string().required("Vui lòng nhập tên người dùng"),
  email: yup.string().email("Email không hợp lệ").required("Vui lòng nhập email"),
  password: yup.string().min(6, "Mật khẩu ít nhất 6 ký tự").required("Vui lòng nhập mật khẩu"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Mật khẩu xác nhận không khớp")
    .required("Vui lòng xác nhận mật khẩu"),
});

export default function RegisterForm() {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: RegisterData) => {
    alert("Đăng ký thành công!\n" + JSON.stringify(data, null, 2));
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        maxWidth: 400,
        margin: "0 auto",
      }}
    >
      <strong style={{ color: "#0ea5e9" }}>🔁 Render count: {renderCount.current}</strong>

      <input placeholder="Tên người dùng" {...register("username")} />
      {errors.username && <span style={{ color: "red" }}>{errors.username.message}</span>}

      <input placeholder="Email" {...register("email")} />
      {errors.email && <span style={{ color: "red" }}>{errors.email.message}</span>}

      <input type="password" placeholder="Mật khẩu" {...register("password")} />
      {errors.password && <span style={{ color: "red" }}>{errors.password.message}</span>}

      <input type="password" placeholder="Xác nhận mật khẩu" {...register("confirmPassword")} />
      {errors.confirmPassword && (
        <span style={{ color: "red" }}>{errors.confirmPassword.message}</span>
      )}

      <button
        type="submit"
        style={{
          background: "#0ea5e9",
          color: "white",
          border: "none",
          borderRadius: 8,
          padding: "8px 16px",
          cursor: "pointer",
        }}
      >
        Đăng ký
      </button>
    </form>
  );
}
