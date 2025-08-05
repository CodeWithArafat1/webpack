const path = require("path");
// const HtmlWebpack = require("html-webpack-plugin");
// const { watchFiles } = require("fs");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { watchFile } = require("fs");

module.exports = {
  entry: "./src/index.js",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "main.js",
  },
    
    devServer: {
      static: "./dist",
      watchFiles: ['./src/index.html'],
      port: 222,
    },


  mode: "development",

  module: {
    rules: [
      {
        //Babel loader
        test: /\.js$/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env"],
            plugins: ["@babel/plugin-syntax-class-properties"],
          },
        },
      },

      {
        // css loader
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
      },

      {
        test: /\.html$/,
        use: "html-loader",
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "main.css",
      // chunkFilename: ['[id].css']
    }),

    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
  ],
};
