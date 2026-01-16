//pascalCase
//camelCase
//snakeCase
//kebabCase
//titleCase
//upperCase
//lowerCase

module.exports = function (plop) {
    plop.setGenerator('generateComponent', {
      description: '新しいコンポーネントを作成し、固定ルートを追加します',
      prompts: [
        {
          type: 'input',
          name: 'name',
          message: 'コンポーネントの名前を入力してください',
        },
        {
            type: 'input',
            name: 'icon',
            message: '使いたいアイコン名を入力してください',
            filter: function (input) {
                // 入力が空の場合にデフォルト値を設定
                return input || 'LabelIcon';
            }
          },
      ],
      actions: function(data){
        data.iconName = data.icon.endsWith('Icon') ? data.icon.slice(0, -4) : data.icon;

      const actions = [
        // 新しいコンポーネントファイルを生成
        {
          type: 'add',
          path: 'features/{{pascalCase name}}/pages/{{pascalCase name}}.tsx',
          templateFile: 'plop-templates/pages/Component.tsx.hbs',
        },
        // MenuItemのiconのimport追加
        {
            type: 'append',
            path: 'features/resource/components/DefaultMenu.tsx',
            pattern: '{/* PLOP_INJECT_ICON_IMPORT */}',
            template: `import {{pascalCase icon}} from '@mui/icons-material/{{pascalCase iconName}}';`,
            },
        // MenuItemの追加
        {
            type: 'append',
            path: 'features/resource/components/DefaultMenu.tsx',
            pattern: '{/* PLOP_INJECT_MENU */}',
            template: ` {/* @ts-ignore */}
                        <Menu.Item to="/{{kebabCase name}}" primaryText="{{pascalCase name}}" leftIcon={<{{pascalCase icon}}/>}/>`,
          },
          // Routeのimportの追加
          {
            type: 'append',
            path: 'App.tsx',
            pattern: '{/* PLOP_INJECT_ROUTE_IMPORT */}',
            template: 'import {{pascalCase name}} from "./features/{{pascalCase name}}/pages/{{pascalCase name}}";',
          },
        // Routeの追加
        {
            type: 'append',
            path: 'App.tsx',
            pattern: '{/* PLOP_INJECT_ROUTE */}',
            template: '<Route path="/{{kebabCase name}}" element={<{{pascalCase name}} />} />',
            },
      ];
        // actionsの各アクションにエラーハンドリングを追加
        return actions.map(action => {
        return async function (answers, config, plop) {
            try {
                const result = await action(answers, config, plop);
                return result;
            } catch (error) {
                throw new Error(`エラーが発生しました: ${error.message}`);
            }
        };
    });
    }
    });
  };