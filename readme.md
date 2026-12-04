# gnome-screenshort-cut-extension

A panel button for GNOME's native screenshot tool. Left-click: opens the native screenshot tool. Right-click: captures the screen instantly.

![Screenshot](screenshot.jpg)

[![Get it on GNOME Extensions](get-it-on-gnome-extensions.png)](https://extensions.gnome.org/extension/6868/screenshort-cut)

## Packing the extension

```sh
gnome-extensions pack --out-dir=./dst --force ./src
```

## Install the extension

```sh
gnome-extensions install --force ./dst/screenshort-cut@pauloimon.shell-extension.zip
```

## Testing the extension

You may need [`mutter-devkit`](https://gjs.guide/extensions/development/creating.html#wayland-sessions) installed on your system.

```sh
dbus-run-session gnome-shell --devkit --wayland
```
