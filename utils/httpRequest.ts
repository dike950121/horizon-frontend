import { axiosInstance } from "./config";

export const httpGet = (route: string, token: string) => {
  return fetch(route, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      authorization: token,
    },
  });
};

export const httpPost = (route: string, body: object) => {
  return axiosInstance.post(route, body);
};

export const httpPut = (route: string, token: string, body: object) => {
  return fetch(route, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      authorization: token,
    },
    body: JSON.stringify(body),
  });
};

export const httpDelete = (route: string, token: string) => {
  return fetch(route, {
    method: "Delete",
    headers: {
      "Content-Type": "application/json",
      authorization: token,
    },
    // body: JSON.stringify(body),
  });
};

// import { refreshToken } from "../lib/supabase/supabaseClient";

// export const httpGet = async (route: string, token: string) => {
//   const access_token = await refreshToken();
//   console.log(access_token);
//   return fetch(route, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       authorization: access_token,
//       role: "user",
//     },
//   });
// };

// export const httpPost = async (route: string, token: string, body: object) => {
//   const access_token = await refreshToken();
//   return fetch(route, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       authorization: access_token,
//       role: "user",
//     },
//     body: JSON.stringify(body),
//   });
// };

// export const httpOnboardingPost = (
//   route: string,
//   token: string,
//   body: object
// ) => {
//   return fetch(route, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       authorization: token,
//       role: "user",
//     },
//     body: JSON.stringify(body),
//   });
// };

// export const httpPut = async (route: string, token: string, body: object) => {
//   const access_token = await refreshToken();
//   return fetch(route, {
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json",
//       authorization: access_token,
//     },
//     body: JSON.stringify(body),
//   });
// };

// export const httpOnboardingPut = async (
//   route: string,
//   token: string,
//   body: object
// ) => {
//   return fetch(route, {
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json",
//       authorization: token,
//     },
//     body: JSON.stringify(body),
//   });
// };

// export const httpDelete = async (route: string, token: string) => {
//   const access_token = await refreshToken();
//   return fetch(route, {
//     method: "Delete",
//     headers: {
//       "Content-Type": "application/json",
//       authorization: access_token,
//     },
//     // body: JSON.stringify(body),
//   });
// };
