import {
  Admin,
  Resource,
  ListGuesser,
  ShowGuesser,
  radiantLightTheme,
  radiantDarkTheme,
  CustomRoutes,
  DataProvider,
} from "react-admin";
import { Route, BrowserRouter } from "react-admin/node_modules/react-router";
// import { Route, BrowserRouter } from "react-router-dom";
import {
  PostCreate,
  PostEdit,
  PostList,
} from "./features/resource/source/posts";
import PostIcon from "@mui/icons-material/Book";
import UserIcon from "@mui/icons-material/Group";

import DefaultLayout from "./layout/DefaultLayout";
import { i18nProvider } from "./messages/errorMessages";
import { DashboardProvider } from "./shared/hooks/useDashboardState";
import addUserProfileOverrides from "./dataProvider/dataProviderTutorial";
import { DefaultDashboard } from "./features/dashboard/pages/DefaultDashboard";
import { authProviderTutorial } from "./auth/authProviderTutorial";
import AdminLoginPage from "./features/login/pages/AdminLoginPage";
import { BaseSnackbar } from "./shared/components/Snackbar/BaseSnackbar";
import { ProfileEdit } from "./features/profileEdit/pages/ProfileEdit";

{
  /* PLOP_INJECT_ROUTE_IMPORT */
}
import Sample from "./features/Sample/pages/Sample";
import { oAuthProvider } from "./auth/oAuthProvider";
import Keycloak, {
  KeycloakConfig,
  KeycloakInitOptions,
  KeycloakTokenParsed,
} from "keycloak-js";
import {
  keycloakAuthProvider,
  LoginPage,
  PermissionsFunction,
} from "ra-keycloak";
import { authProvider } from "./auth/authProvider";
import { TempLoginPage } from "./features/login/pages/TempLoginPage";
import AuthLogin from "./features/login/pages/AuthLogin";

// const keycloak = new Keycloak('/keycloak.json');
const config: KeycloakConfig = {
  url: "http://localhost:8080/auth",
  realm: "Marmelab",
  clientId: "front-marmelab",
};
const configs: KeycloakConfig = {
  url: "https://172.16.15.236/auth_server/",
  realm: "template_pj_realm",
  clientId: "template_pj_client",
};
const keycloak = new Keycloak(configs);

// here you can implement the permission mapping logic for react-admin
const getPermissions = async (decoded: KeycloakTokenParsed) => {
  const roles = decoded?.realm_access?.roles;
  console.log(roles, decoded);
  if (!roles) {
    return false;
  }
  if (roles.includes("admin")) return "admin";
  if (roles.includes("user")) return "user";
  return false;
};

const initOptions: KeycloakInitOptions = {
  // onLoad: 'check-sso',
  onLoad: "login-required",
  redirectUri: "https://localhost:5173/auth-login",
  // redirectUri: "https://172.16.15.236/manage_service/debug/callback",
  // redirectUri: 'https://172.16.15.236/manage_service/debug/login',
  flow: "standard", // responseType: 'code',
  scope: "profile email",
  pkceMethod: "S256", // code_challenge_method: 'S256',
  useNonce: false,
  responseMode: "query",
  // responseType: 'code id_token toke'
  // code_challenge:'RN9FbJMIubzxCqJbam8QAft6Sg64RxsKTl-ozKKjEqU',
  // state: '60c05102-8a3b-4ce6-9f53-fc28be780f1d',
};

const myKeycloakAuthProvider = keycloakAuthProvider(keycloak, {
  initOptions,
  loginRedirectUri: `https://localhost:5173/`,
  logoutRedirectUri: 'https://172.16.15.236/manage_service/debug/login',
  onPermissions: getPermissions,
});

const myauth = {
  ...myKeycloakAuthProvider,
  // async checkAuth() {
  //   {
  //     throw new Error('Failed to obtain access token222222222222.');
  // }
  // },
  //   async logout() {
  //     let redirectUri = `${window.location.origin}/login`;
  //     console.log(redirectUri)
  //     keycloak.logout({
  //       redirectUri,
  //   });
  //   console.log(redirectUri)
  //     return false;
  // },
  // async login() {
  //   let redirectUri = `${window.location.origin}/auth-callback`;
  //   console.log(
  //     redirectUri,
  //     "---------------------------------------------------"
  //   );
  //   return keycloak.login({
  //     redirectUri,
  //   });
  // },
};

export const keyCloakTokenDataProviderBuilder = (
  dataProvider: DataProvider,
  keycloak: Keycloak
) =>
  new Proxy(dataProvider, {
    get: (target, name) => (resource: any, params: any) => {
      if (typeof name === "symbol" || name === "then") {
        return;
      }
      console.log(
        `Simulating call to dataprovider.${name}() with keycloak token: ${keycloak.token}`
      );
      return dataProvider[name](resource, params);
    },
  });
const data = keyCloakTokenDataProviderBuilder(
  addUserProfileOverrides,
  keycloak
);

export const App = () => {
  return (
      <DashboardProvider>
        <Admin
          layout={DefaultLayout}
          theme={radiantLightTheme}
          darkTheme={radiantDarkTheme}
          dataProvider={data}
          dashboard={DefaultDashboard}
          authProvider={myKeycloakAuthProvider}
          loginPage={AdminLoginPage}
          i18nProvider={i18nProvider}
          notification={BaseSnackbar}
        >
          {(permissions) => (
            <>
              <Resource
                name="posts"
                list={PostList}
                edit={PostEdit}
                create={PostCreate}
                icon={PostIcon}
                options={{ label: "Posts" }}
              />
              <Resource
                name="users"
                list={ListGuesser}
                show={ShowGuesser}
                icon={UserIcon}
              />
              {permissions ? (
                <>
                {permissions === "admin" ? <></> : null}
                </>
              ) : null}
                {/* <CustomRoutes> */}
                {/* <Route path="/auth-login" element={<AuthLogin />} /> */}

                {/* <Route path="/profile-edit" element={<ProfileEdit />} /> */}
                  {/* PLOP_INJECT_ROUTE */}
                  {/* <Route path="/sample" element={<Sample />} /> */}
                  {/* <></> */}
                {/* </CustomRoutes> */}
            </>
          )}
        {/* <Route>
          <Route path="#/auth-login" element={<AuthLogin />} />
        </Route> */}
        </Admin>
      </DashboardProvider>
  );
};
