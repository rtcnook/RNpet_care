module.exports = async (merge) => {
  const config = {
    projectName: "pet-care-taro",
    date: "2026-04-29",
    designWidth: 375,
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      828: 1.81 / 2
    },
    sourceRoot: "src",
    outputRoot: process.env.TARO_ENV === "harmony-hybrid" ? "harmony/entry/src/main/resources/rawfile" : "dist",
    framework: "react",
    rn: {
      appName: "PetCareTaro"
    },
    compiler: {
      type: "webpack5",
      prebundle: {
        enable: false
      }
    },
    cache: {
      enable: false
    },
    terser: {
      enable: false
    },
    csso: {
      enable: false
    },
    webpackChain(chain) {
      chain.optimization.minimize(false);
    },
    mini: {
      postcss: {
        pxtransform: {
          enable: true
        },
        cssModules: {
          enable: false
        }
      }
    },
    h5: {
      publicPath: "/",
      staticDirectory: "static",
      postcss: {
        autoprefixer: {
          enable: true
        },
        cssModules: {
          enable: false
        }
      }
    }
  };

  return merge({}, config);
};
