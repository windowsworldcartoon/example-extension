import Extension from "@windowsworldcartoon/codeinspector-extension-handler";

class ExampleExtension extends Extension {
  constructor({ api, config, extensionPath }) {
    super({ api, config, extensionPath });
    this.name = 'Example Extension';
  }

  activate() {
    console.log('Example extension activated');
    
    // Register a command
    this.api.registerCommand('example.hello', () => {
      this.api.showNotification(
        'Example Extension',
        'Hello from the example extension!'
      );
      return { message: 'Hello!' };
    });

    // Register a menu
    this.api.registerMenu({
      id: 'example-menu',
      label: 'Example Extension',
      submenu: [
        {
          id: 'example.hello',
          label: 'Say Hello',
          command: 'example.hello'
        },
        {
          id: 'example.info',
          label: 'Show Info',
          command: 'example.info'
        }
      ]
    });

    // Register another command
    this.api.registerCommand('example.info', () => {
      const info = {
        extension: this.name,
        version: this.config?.version || 'unknown',
        path: this.extensionPath
      };
      this.api.showNotification(
        'Extension Info',
        JSON.stringify(info, null, 2)
      );
      return info;
    });

    // Register a keybinding
    this.api.registerKeybinding({
      command: 'example.hello',
      key: 'Ctrl+Shift+E',
      mac: 'Cmd+Shift+E'
    });

    console.log('Example extension fully activated');
  }

  deactivate() {
    console.log('Example extension deactivated');
  }
}

export default ExampleExtension;
