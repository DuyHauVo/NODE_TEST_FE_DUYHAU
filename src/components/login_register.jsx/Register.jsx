import React from "react";
import { Link } from "react-router-dom";

function Register(props) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form className="w-full max-w-2xl">
        <div class="border-b border-gray-900/10 pb-12 mx-auto">
          <h2 class="text-2xl font-semibold text-gray-900">REGISTER FORM</h2>

          <div class="mt-5 gridgap-x-6 gap-y-8 sm:grid-cols-6">
            <div class="sm:col-span-3">
              <label
                for="last-name"
                class="block text-sm/6 font-medium text-gray-900"
              >
                User name
              </label>
              <div class="mt-2">
                <input
                  id="last-name"
                  type="text"
                  name="last-name"
                  autocomplete="family-name"
                  class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                />

                <div class="sm:col-span-4">
                  <label
                    for="email"
                    class="block text-sm/6 font-medium text-gray-900"
                  >
                    Email address
                  </label>
                  <div class="mt-2">
                    <input
                      id="email"
                      type="email"
                      name="email"
                      autocomplete="email"
                      class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>
                </div>
                <div class="sm:col-span-4">
                  <label
                    for="email"
                    class="block text-sm/6 font-medium text-gray-900"
                  >
                    Password
                  </label>
                  <div class="mt-2">
                    <input
                      id="password"
                      type="password"
                      name="pass"
                      autocomplete="password"
                      class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>
                </div>
                <div class="sm:col-span-4">
                  <label
                    for="email"
                    class="block text-sm/6 font-medium text-gray-900"
                  >
                    Check Pass
                  </label>
                  <div class="mt-2">
                    <input
                      id="password"
                      type="password"
                      name="checkpasss"
                      autocomplete="password"
                      class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-6 flex items-center justify-end gap-x-6">
          <Link to={"/login"} class="text-sm/6 font-semibold text-gray-900">
            Login
          </Link>
          <button
            type="submit"
            class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Sutmib
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
