import * as vscode from 'vscode';
import { VsixEditorProvider } from './vsixEditorProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('VSIX Viewer extension is now active');
    
    // Register the custom editor provider
    const provider = new VsixEditorProvider(context);
    context.subscriptions.push(
        vscode.window.registerCustomEditorProvider(
            'vsixViewer.vsixEditor',
            provider,
            {
                webviewOptions: {
                    retainContextWhenHidden: true,
                },
                supportsMultipleEditorsPerDocument: false,
            }
        )
    );
}

export function deactivate() {}
