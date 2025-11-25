import * as vscode from 'vscode';
import * as path from 'path';

export class VsixEditorProvider implements vscode.CustomReadonlyEditorProvider {
    constructor(private readonly context: vscode.ExtensionContext) {}

    openCustomDocument(
        uri: vscode.Uri,
        openContext: vscode.CustomDocumentOpenContext,
        token: vscode.CancellationToken
    ): vscode.CustomDocument {
        return {
            uri,
            dispose: () => {}
        };
    }

    async resolveCustomEditor(
        document: vscode.CustomDocument,
        webviewPanel: vscode.WebviewPanel,
        token: vscode.CancellationToken
    ): Promise<void> {
        webviewPanel.webview.options = {
            enableScripts: true
        };

        const fileData = await vscode.workspace.fs.readFile(document.uri);
        const fileName = path.basename(document.uri.fsPath);

        webviewPanel.webview.html = this.getHtmlContent(fileName, fileData.length);
    }

    private getHtmlContent(fileName: string, fileSize: number): string {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VSIX Viewer</title>
    <style>
        body {
            font-family: var(--vscode-font-family);
            padding: 20px;
            color: var(--vscode-foreground);
        }
        h1 { color: var(--vscode-textLink-foreground); }
        .info { margin: 10px 0; }
        .label { font-weight: bold; }
    </style>
</head>
<body>
    <h1>VSIX File Viewer</h1>
    <div class="info">
        <span class="label">File:</span> ${fileName}
    </div>
    <div class="info">
        <span class="label">Size:</span> ${(fileSize / 1024).toFixed(2)} KB
    </div>
</body>
</html>`;
    }
}
