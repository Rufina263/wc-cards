const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack').container.ModuleFederationPlugin;
const deps = require('./package.json').dependencies;


module.exports = {
    entry: './src/index.js',
    mode: 'development',
    devServer: { port: 3003 },
    module: {
        rules: [
            { test: /\.js$/, loader: 'babel-loader', exclude: /node_modules/ }
        ]
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'wc_cards',
            filename: 'remoteEntry.js',
            exposes: { './init': './src/init.js' },
            shared: { lit: { singleton: true, requiredVersion: deps.lit } }
        }),
        new HtmlWebpackPlugin({ template: './public/index.html' })
    ],
    resolve: { extensions: ['.js'] }
};