import { useState } from "react";
import BrandLogo from "../../components/BrandLogo";
import dimsumImage from "../../assets/images/dimsum.png";

function Login({onLogin}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      alert("Please enter your username and password.");
      return;
    }

   onLogin();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#ebebeb] p-4 md:p-8">
      <section className="grid min-h-[560px] w-full max-w-[860px] overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/15 md:grid-cols-[54.7%_45.3%]">
        {/* Left Panel */}
        <div className="flex items-center justify-center bg-[#a00000] p-5 md:p-[37px_42px]">
          <div className="relative flex min-h-[380px] w-full flex-col overflow-hidden bg-[#eeeeee] md:min-h-[484px]">
            {/* Quote */}
            <div className="relative z-10 mt-24 text-center text-[#900000] md:mt-[135px]">
              <p className="text-[13px] italic">
                "Try it <strong>once</strong>, and you'll{" "}
                <strong>never stop.</strong>"
              </p>

              <span className="mt-1 block pr-[22%] text-right text-2xl">
                かね
              </span>
            </div>

            {/* Product Image */}
            <div className="absolute bottom-0 left-1/2 h-[360px] w-[110%] -translate-x-1/2 md:h-[400px] md:w-[110%]">
              <img
                src={dimsumImage}
                alt="Kane Dimsum"
                className="h-full w-full object-contain"
              />

              {/* Logo on Product */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                <BrandLogo size="normal" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex items-start justify-center bg-[linear-gradient(135deg,#f0f0f2_0%,#ffffff_50%,#f5f5f6_100%)] px-7 py-9 md:px-12">
          <div className="w-full max-w-[380px]">
            {/* Application Title */}
            <header className="mb-[38px]">
              <h2 className="text-[15px] font-bold leading-relaxed text-[#8f0000]">
                Kane Dimsum Stok
                <br />
                Management System
              </h2>
            </header>

            {/* Login Heading */}
            <div className="mb-5">
              <h1 className="text-base font-bold text-[#900000]">Login</h1>

              <p className="text-xs text-[#777777]">
                Please enter your credentials.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-[13px]">
              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-[10px] font-semibold text-[#333333]"
                >
                  Username
                </label>

                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Enter your username"
                  className="h-[39px] w-full rounded-lg border border-[#bdbdbd] bg-white px-3 text-xs outline-none transition focus:border-[#990000] focus:ring-2 focus:ring-[#990000]/10"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-[10px] font-semibold text-[#333333]"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="h-[39px] w-full rounded-lg border border-[#bdbdbd] bg-white px-3 pr-16 text-xs outline-none transition focus:border-[#990000] focus:ring-2 focus:ring-[#990000]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 hover:text-[#900000]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="mt-2 h-[39px] w-full rounded-lg bg-[#a00000] text-xs text-white transition hover:bg-[#800000] active:scale-[0.99]"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;

