const { FusesPlugin } = require("@electron-forge/plugin-fuses");
const { FuseV1Options, FuseVersion } = require("@electron/fuses");

module.exports = {
  packagerConfig: {
    asar: true,
  },
  rebuildConfig: {},
  makers: [
    // 目标平台： Windows (win32),输出格式： .exe可执行文件和 .nupkg更新包
    {
      name: "@electron-forge/maker-squirrel",
      config: {},
    },
    // 目标平台： 通常用于 macOS (darwin)， 也可以用于其他平台。
    // {
    //   name: "@electron-forge/maker-zip",
    //   platforms: ["darwin"],
    // },
    // 目标平台： macOS (darwin),输出格式： .dmg磁盘映像文件
    {
      name: "@electron-forge/maker-dmg",
      config: {
        // background: "./src/assets/dmg-background.png",
        format: "ULFO",
      },
    },
    // 目标平台： Linux​ (基于 Debian 的发行版，如 Ubuntu, Debian),输出格式： .deb包
    {
      name: "@electron-forge/maker-deb",
      config: {},
    },
    // 目标平台： Linux​ (基于 Red Hat 的发行版，如 Fedora, CentOS, RHEL),输出格式： .rpm包
    {
      name: "@electron-forge/maker-rpm",
      config: {},
    },
  ],
  plugins: [
    {
      name: "@electron-forge/plugin-auto-unpack-natives",
      config: {},
    },
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};
