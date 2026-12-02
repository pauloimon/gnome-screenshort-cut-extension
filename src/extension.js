import Clutter from 'gi://Clutter'
import Shell from 'gi://Shell'
import St from 'gi://St'

import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js'
import * as Main from 'resource:///org/gnome/shell/ui/main.js'
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js'
import * as Screenshot from 'resource:///org/gnome/shell/ui/screenshot.js'

export default class extends Extension {
  enable () {
    this._panelMenuButton = new PanelMenu.Button(0, this.metadata.name, false)

    this._panelMenuButton.add_child(
      new St.Icon({
        icon_name: 'camera-photo-symbolic',
        style_class: 'system-status-icon'
      })
    )

    Main.panel.addToStatusArea(this.uuid, this._panelMenuButton)

    // Quick fix to GNOME 49+
    this._panelMenuButton.clear_actions()

    this._buttonPressHandlerId = this._panelMenuButton.connect('button-press-event', (_, event) => {
      switch (event.get_button()) {
        case Clutter.BUTTON_PRIMARY:
          Main.screenshotUI.open()

          break
        case Clutter.BUTTON_SECONDARY:
          void (async () => {
            try {
              const screenshot = new Shell.Screenshot()
              const [content] = await screenshot.screenshot_stage_to_content()
              const texture = content.get_texture()

              await Screenshot.captureScreenshot(texture, null, 1, null)
            } catch (error) {
              logError(error, '[Screenshort-cut] Error capturing screenshot')
            }
          })()

          break
        default:
          return Clutter.EVENT_PROPAGATE
      }

      return Clutter.EVENT_STOP
    })
  }

  disable () {
    if (this._buttonPressHandlerId) {
      this._panelMenuButton.disconnect(this._buttonPressHandlerId)
      this._buttonPressHandlerId = null
    }

    this._panelMenuButton?.destroy()
    this._panelMenuButton = null
  }
}
