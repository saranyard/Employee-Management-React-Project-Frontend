// import axios from "axios";

// const API = axios.create({
//     baseURL: "http://127.0.0.1:8000/api/",
// });

// // Automatically attach JWT token
// API.interceptors.request.use((req) => {

//     const token = localStorage.getItem("token");

//     if (token) {
//         req.headers.Authorization = `Bearer ${token}`;
//     }

//     return req;

// });

// export default API;









// import axios from "axios";

// const API = axios.create({
//     baseURL: "http://127.0.0.1:8000/api/",
// });

// // Request interceptor
// API.interceptors.request.use((req) => {
//     const token = localStorage.getItem("token");

//     if (token) {
//         req.headers.Authorization = `Bearer ${token}`;
//     }

//     return req;
// });

// // 🔥 Response interceptor (HANDLE 401)
// API.interceptors.response.use(
//     (response) => response,
//     async (error) => {

//         const originalRequest = error.config;

//         if (error.response?.status === 401 && !originalRequest._retry) {

//             originalRequest._retry = true;

//             try {
//                 const refresh = localStorage.getItem("refresh_token");

//                 const res = await axios.post(
//                     "http://127.0.0.1:8000/api/token/refresh/",
//                     { refresh }
//                 );

//                 // save new access token
//                 localStorage.setItem("token", res.data.access);

//                 // retry original request
//                 originalRequest.headers.Authorization = `Bearer ${res.data.access}`;

//                 return API(originalRequest);

//             } catch (err) {
//                 // logout if refresh also fails
//                 localStorage.clear();
//                 window.location.href = "/login";
//             }
//         }

//         return Promise.reject(error);
//     }
// );

// export default API;









// import axios from "axios";

// const API = axios.create({
//     baseURL: "http://127.0.0.1:8000/api/",
// });

// // 🔥 RESPONSE INTERCEPTOR
// API.interceptors.response.use(
//     (response) => response,
//     async (error) => {

//         const originalRequest = error.config;

//         // 🔥 Show actual error (very important)
//         console.log("API Error:", error.response?.data);

//         // If no response (network error)
//         if (!error.response) {
//             console.log("Network error");
//             return Promise.reject(error);
//         }

//         // 🔥 Handle 401 (token expired)
//         if (error.response.status === 401 && !originalRequest._retry) {

//             originalRequest._retry = true;

//             const refresh = localStorage.getItem("refresh_token");

//             // ❌ No refresh token → stay on page (DEV)
//             if (!refresh) {
//                 console.log("No refresh token found");
//                 return Promise.reject(error);
//             }

//             try {
//                 const res = await axios.post(
//                     "http://127.0.0.1:8000/api/token/refresh/",
//                     { refresh }
//                 );

//                 // ✅ Save new token
//                 localStorage.setItem("token", res.data.access);

//                 // ✅ Retry original request
//                 originalRequest.headers.Authorization = `Bearer ${res.data.access}`;

//                 return API(originalRequest);

//             } catch (err) {

//                 console.log("Refresh token failed", err.response?.data);

//                 // ❌ DEV MODE → DO NOT REDIRECT
//                 // localStorage.clear();
//                 // window.location.href = "/employee-login";

//                 return Promise.reject(err);
//             }
//         }

//         return Promise.reject(error);
//     }
// );

// export default API;









import axios from "axios";

const API = axios.create({
    // baseURL: "http://127.0.0.1:8000/api/",
    baseURL: "https://sarun.pythonanywhere.com/api/",

});


// ✅ REQUEST INTERCEPTOR (Attach Access Token)
API.interceptors.request.use(
    (req) => {
        const token = localStorage.getItem("token");

        if (token) {
            req.headers.Authorization = `Bearer ${token}`;
        }

        return req;
    },
    (error) => Promise.reject(error)
);


// ✅ RESPONSE INTERCEPTOR (Handle 401 + Refresh Token)
API.interceptors.response.use(
    (response) => response,
    async (error) => {

        const originalRequest = error.config;

        // 🔍 Log backend error (very useful for 400 debugging)
        console.log("API Error:", error.response?.data);

        // ❌ Network error
        if (!error.response) {
            console.log("Network error");
            return Promise.reject(error);
        }

        // 🔥 Handle expired token (401)
        if (error.response.status === 401 && !originalRequest._retry) {

            originalRequest._retry = true;

            const refresh = localStorage.getItem("refresh_token");

            // ❌ No refresh token → reject
            if (!refresh) {
                console.log("No refresh token found");
                return Promise.reject(error);
            }

            try {
                // 🔄 Get new access token
                const res = await axios.post(
                    "http://127.0.0.1:8000/api/token/refresh/",
                    { refresh }
                );

                const newAccessToken = res.data.access;

                // ✅ Save new token
                localStorage.setItem("token", newAccessToken);

                // ✅ Update header for retry
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

                // ✅ Retry original request
                return API(originalRequest);

            } catch (refreshError) {

                console.log("Refresh token failed:", refreshError.response?.data);

                // ❌ Clear storage & redirect to login
                localStorage.clear();
                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default API;