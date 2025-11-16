# Example Extension

A simple example extension demonstrating CodeInspector's extension API.

## Features

- Register commands using the Extension API
- Show notifications to the user
- Access system information
- Register menu items

## Commands

- `example.hello` - Displays a hello notification
- `example.getInfo` - Shows system information

## Usage

1. This extension loads automatically from the `extensions/example-extension` directory
2. Commands can be called from the renderer process using:
   ```javascript
   await window.electronAPI.extensionCommand('example-extension', 'hello');
   ```

## Extension API

The extension receives an API object with the following methods:

- `registerCommand(name, handler)` - Register a command
- `registerMenu(menuItem)` - Register a menu item
- `executeCommand(name, args)` - Execute a registered command
- `showNotification(title, message)` - Show a notification to the user
- `getSystemInfo()` - Get system information
- `getConfig(key)` - Get application configuration
- `onCommand(name, handler)` - Listen for command execution

## Lifecycle

- `activate()` - Called when the extension is loaded
- `deactivate()` - Called when the extension is unloaded
