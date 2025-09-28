import axios from "axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";

export default function Login() {
  const validationSchema = yup.object({
    email: yup.string().email().required(),
    password: yup.string().required(),
  });
  const navigate = useNavigate();
  const handleSubmit = (values) => {
    let domain = "http://82.112.241.233:1993";
    let endPoint = "/api/auth/local";
    let data = {
      identifier: values.email,
      password: values.password,
    };
    let url = domain + endPoint;
    axios
      .post(url, data)
      .then((res) => {
        toast.success("Login successful!");
        sessionStorage.setItem("jwt", res.data.jwt);
        navigate("/admin");
      })
      .catch((err) => {
        toast.error(err.response.data.error.message);
      });
    
  };

  return (
    <div className="login w-full h-screen flex justify-center items-center">
      <Formik
        initialValues={{ email: "", password: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <Form className="bg-white w-[500px] h-[500px] dark:bg-zinc-900 shadow-2xl rounded-2xl overflow-hidden border-4 border-blue-400 dark:border-blue-800">
          <div className="px-8 py-10 md:px-10">
            <h2 className="text-4xl font-extrabold text-center text-zinc-800 dark:text-white">
              Welcome Back!
            </h2>
            <p className="text-center text-zinc-600 dark:text-zinc-400 mt-3">
              We missed you, sign in to continue.
            </p>
            <div className="mt-10">
              <div className="relative">
                <label className="block mb-3 text-sm font-medium text-zinc-600 dark:text-zinc-200">
                  Email
                </label>
                <Field
                  name="email"
                  placeholder="you@example.com"
                  className="block w-full px-4 py-3 mt-2 text-zinc-800 bg-white border-2 rounded-lg dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-opacity-50 focus:outline-none focus:ring focus:ring-blue-400"
                />
                <ErrorMessage
                  name="email"
                  component={"p"}
                  className="text-red-500"
                />
              </div>
              <div className="mt-6">
                <label className="block mb-3 text-sm font-medium text-zinc-600 dark:text-zinc-200">
                  Password
                </label>
                <Field
                  name="password"
                  placeholder="••••••••"
                  className="block w-full px-4 py-3 mt-2 text-zinc-800 bg-white border-2 rounded-lg dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-opacity-50 focus:outline-none focus:ring focus:ring-blue-400"
                />
                <ErrorMessage
                  name="password"
                  component={"p"}
                  className="text-red-500"
                />
              </div>
              <div className="mt-10">
                <button
                  className="w-full px-4 py-3 tracking-wide text-white transition-colors duration-200 transform bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-blue-400 dark:focus:ring-blue-800"
                  type="submit"
                >
                  Let's Go
                </button>
              </div>
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
}
