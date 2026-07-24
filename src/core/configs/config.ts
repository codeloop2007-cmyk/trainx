export type Env = "development" | "production";

type Config = {
  clerk: {
    publishableKey: string;
  };
  http: {
    url: string;
  };
  env: Env;
};

export const config: Config = {
  clerk: {
    publishableKey:
      "pk_test_YWxsb3dlZC1zY3VscGluLTcuY2xlcmsuYWNjb3VudHMuZGV2JA",
  },
  http: {
    url: "http://10.218.150.85:3000",
  },
  env: "development",
};
