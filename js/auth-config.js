// 公開ソースによる簡易認証。機密情報は設定しないこと。
export const AUTH_CONFIG = {
    enabled: true,
    passcode: "0912",
    version: 1,
    sessionHours: 24,
    maxAttempts: 5,
    lockoutSeconds: 60
};
