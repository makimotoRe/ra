import { test, expect } from "@playwright/test";

test.describe("login画面", () => {
    test("1.初期表示", async ({ page }) => {
        await page.goto("http://localhost:5173/#/login");

        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワード表示切替ボタンが存在するか確認
        const togglePasswordVisibilityButton = await page.getByLabel('toggle password visibility');
        expect(togglePasswordVisibilityButton).not.toBeNull();

        await page.screenshot({ path: 'test-results/1初期表示.png' });
    });

    test("2&3.パスワード表示/非表示",async ({page})=>{
        await page.goto("http://localhost:5173/#/login");

        // パスワード表示切替ボタンが存在するか確認
        const togglePasswordVisibilityButton = await page.getByLabel('toggle password visibility');
        expect(togglePasswordVisibilityButton).not.toBeNull();

        // パスワードフィールドに「text」という文字列を入力
        const passwordField = await page.getByLabel('Password *');
        await passwordField.fill('text');

        // パスワード表示切替ボタンをクリック
        await togglePasswordVisibilityButton.click();

        // パスワードフィールドのタイプが'text'に変わったことを確認
        const passwordFieldTypeAfterToggle = await page.getAttribute('input[name="password"]', 'type');
        expect(passwordFieldTypeAfterToggle).toBe('text');
          await page.screenshot({ path: 'test-results/2.png' });

        // パスワード表示切替ボタンを再度クリックして非表示に戻す
        await togglePasswordVisibilityButton.click();
          await page.screenshot({ path: 'test-results/3.png' });

        // パスワードフィールドのタイプが'password'に戻ったことを確認
        const passwordFieldTypeAfterToggleBack = await page.getAttribute('input[name="password"]', 'type');
        expect(passwordFieldTypeAfterToggleBack).toBe('password');
    })
    
    test("4.空文字入力時",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");

        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('testuser');

        // 入力が反映されていることを確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('testuser');

        // 入力を消して空にする
        await usernameField.fill('');

        // 空入力の確認
        usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('');

        // // ヘルパーメッセージが表示されるのを確認
        const helperMessage = await page.locator('text=入力してください').first();
        expect(helperMessage).toBeVisible();

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('testpassword');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('testpassword');

        // 入力を消して空にする
        await passwordField.fill('');

        // 空入力の確認
        passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('');

        // ヘルパーメッセージが表示されるのを確認
        let passwordHelperMessage = await page.locator('text=入力してください').nth(1);
        await expect(passwordHelperMessage).toBeVisible();
          await page.screenshot({ path: 'test-results/4.png' });
    })

    test("5.不正な入力値入力時",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");

        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('?');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('?');

        // // ヘルパーメッセージが表示されるのを確認
        const helperMessage = await page.locator('text=不正な入力値が含まれています').first();
        expect(helperMessage).toBeVisible();

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('?');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('?');

        // ヘルパーメッセージが表示されるのを確認
        let passwordHelperMessage = await page.locator('text=不正な入力値が含まれています').nth(1);
        await expect(passwordHelperMessage).toBeVisible();
          await page.screenshot({ path: 'test-results/5.png' });
    })

    test("6.不正な入力値ボタン押下時",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");

        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('?');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('?');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('?');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('?');

        // ボタンのセレクタを変更してクリックする操作を行います
        const submitButton = page.locator('button[type="button"]');
        await submitButton.click();

        // ダイアログが表示されることを待機し、そのメッセージを検証します
        page.once('dialog', async dialog => {
            expect(dialog.message()).toBe('フォームにエラーがあります。確認してください');
            await dialog.dismiss();
        });

          await page.screenshot({ path: 'test-results/6.png' });
    })

    test("7.5文字入力ボタン押下時",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('LaK-1');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('LaK-1');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('L.K-1');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('L.K-1');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();
        await page.goto('http://localhost:5173/#/login');

        // エラーメッセージが表示されているか確認します
        const errorMessage = page.getByRole('alert');
        await expect(errorMessage).toHaveText('6文字以上でお願いします');

          await page.screenshot({ path: 'test-results/7.png' });

    })

    test("8.21文字入力ボタン押下時",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('ThisIsATestString-123');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('ThisIsATestString-123');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('ThisIsATestString-12.');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('ThisIsATestString-12.');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();

          // エラーメッセージが表示されているか確認します
        const errorMessage = page.getByRole('alert');
        await expect(errorMessage).toHaveText('20文字以内でお願いします');

          await page.screenshot({ path: 'test-results/8.png' });

    })

    test("9.DB内の存在可否 username:可 password:否",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('template-test0');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('template-test0');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('template-dummy');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('template-dummy');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();

        // エラーメッセージが表示されているか確認します
        const errorMessage = page.getByRole('alert');
        await expect(errorMessage).toHaveText('IDまたはパスワードが間違っています。');

          await page.screenshot({ path: 'test-results/9.png' });

    })

    
    test("10.DB内の存在可否 username:可 password:否 ログイン失敗回数6回目以降",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('template-test0');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('template-test0');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('template-dummy');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('template-dummy');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();
        await page.getByRole('button', { name: 'Sign in' }).click();
        await page.getByRole('button', { name: 'Sign in' }).click();
        await page.getByRole('button', { name: 'Sign in' }).click();
        await page.getByRole('button', { name: 'Sign in' }).click();

        // パスワードフィールドに文字を入力
        await passwordField.fill('template-any');

        // 入力が反映されていることを確認
        passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('template-any');

        await page.getByRole('button', { name: 'Sign in' }).click();


        // エラーメッセージが表示されているか確認します
        const errorMessage = page.getByRole('alert');
        await expect(errorMessage).toHaveText('ログイン試行回数が多すぎます。しばらくしてから再試行してください。');

          await page.screenshot({ path: 'test-results/10.png' });

    })

    test("11.DB内の存在可否 username:否 password:否",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('template-dummy');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('template-dummy');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('template-dummy');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('template-dummy');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();

        // エラーメッセージが表示されているか確認します
        const errorMessage = page.getByRole('alert');
        await expect(errorMessage).toHaveText('IDまたはパスワードが間違っています。');

          await page.screenshot({ path: 'test-results/11.png' });

    })

    test("12.DB内の存在可否 username:可 password:可 文字列長6文字",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('LaKe-1');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('LaKe-1');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('La.K-1');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('La.K-1');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();

        // ページ遷移後に3秒間待機します
        await page.waitForTimeout(3000); // 3000ミリ秒 (3秒)


        // ページのURLが変わっているか確認します
        expect(page.url()).toBe('http://localhost:5173/#/');

          await page.screenshot({ path: 'test-results/12.png' });

    })

    test("13.DB内の存在可否 username:可 password:可 文字列長20文字",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('ThisIsATestString-12');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('ThisIsATestString-12');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('ThisIsATestString-1.');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('ThisIsATestString-1.');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();

        // ページ遷移後に3秒間待機します
        await page.waitForTimeout(3000); // 3000ミリ秒 (3秒)


        // ページのURLが変わっているか確認します
        expect(page.url()).toBe('http://localhost:5173/#/');

          await page.screenshot({ path: 'test-results/13.png' });

    })

    test("14.DB内の存在可否 username:可 password:可 文字列長15文字",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
        // ページが完全にロードされるのを待つ
        await page.waitForLoadState('networkidle');
        
        // ユーザーネームフィールドが存在するか確認
        const usernameField = await page.getByLabel('Username *');
        expect(usernameField).not.toBeNull();

        // ユーザーネームフィールドに文字を入力
        await usernameField.fill('template-test1');

        // 空入力の確認
        let usernameFieldValue = await usernameField.inputValue();
        expect(usernameFieldValue).toBe('template-test1');

        // パスワードフィールドが存在するか確認
        const passwordField = await page.getByLabel('Password *');
        expect(passwordField).not.toBeNull();

        // パスワードフィールドに文字を入力
        await passwordField.fill('template-test1');

        // 入力が反映されていることを確認
        let passwordFieldValue = await passwordField.inputValue();
        expect(passwordFieldValue).toBe('template-test1');

        // ボタンのセレクタを変更してクリックする操作を行います
        await page.getByRole('button', { name: 'Sign in' }).click();

        // ページ遷移後に3秒間待機します
        await page.waitForTimeout(3000); // 3000ミリ秒 (3秒)


        // ページのURLが変わっているか確認します
        expect(page.url()).toBe('http://localhost:5173/#/');

          await page.screenshot({ path: 'test-results/14.png' });

    })

    test("",async ({page}) => {
        await page.goto("http://localhost:5173/#/login");
    })
});