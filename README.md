# template-pj-front

## 言語 & フレームワーク

- **言語**: node 18.16.1~
nvm利用してインストール（社内ファイルサーバから取得）　

### 使用するフレームワークとライブラリ
- **React**: FB製JS/TS フレームワーク コンポーネントベース,仮想DOM,宣言的UIの特徴を持つ　複雑なUIを効率的に開発することが可能になります。
- **React-Admin**: Reactを使用して管理（Admin）アプリケーションを迅速に構築するためのフレームワークです。
- **MUI**: GoogleのMaterial Designガイドラインに基づいたReactコンポーネントライブラリです。モダンで一貫性のあるデザインのUIを迅速に構築できます。

### アーキテクチャ概要
以下参照
https://marmelab.com/react-admin/Architecture.html

## 命名規則
| 対象                                     |     ルール  | 例                              |
| -----------------------------------------| -----------| ------------------------------- |
| Component・SCSS・TESTファイル名,class名   | PascalCase | Dashboard                        |
| 他ファイル名,method名                     | camelCase  | authProvider                     |


## ローカル環境構築
### Installation

Install the application dependencies by running:

```sh
npm install
```

### Development

Start the application in development mode by running:

```sh
npm run dev
```

### Production

Build the application in production mode by running:

```sh
npm run build
```

### DataProvider

The included data provider use [ra-data-json-server](https://github.com/marmelab/react-admin/tree/master/packages/ra-data-json-server). It fits REST APIs powered by [JSON Server](https://github.com/typicode/json-server), such as [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

You'll find an `.env` file at the project root that includes a `VITE_JSON_SERVER_URL` variable. Set it to the URL of your backend. By default, we set it to targets [JSONPlaceholder](https://jsonplaceholder.typicode.com/).
