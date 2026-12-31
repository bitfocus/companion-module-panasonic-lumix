# Panasonic Lumix

Controls Panasonic Lumix cameras over Wi-Fi, including the S5II and S5IIX.

## Setup

1. Connect the camera and the Companion computer to the same network.
2. Put the camera in its Wi-Fi remote control mode.
3. Enter the address of the camera.
4. Approve the controller on the camera if it asks.

Leave **Keep the connection alive** on. The module then reads the ISO value at the set interval, as the camera may otherwise end the connection.

If the camera reports that it is busy three times in a row, the module stops sending anything to it. Recover the camera first, then disable and enable the connection. In early tests, some lockups needed the battery to be removed.

## Actions

- **Video Record Start** and **Video Record Stop**
- **ISO Increase** and **ISO Decrease** go to the next or previous ISO value that the camera offers. Select a manual ISO first.
- **Set** ISO, aperture, shutter speed, exposure compensation, focus mode, metering mode, focus peaking, filter, photo style or video quality. Except for ISO, these haven't been tested on a camera yet.
- **Read Current Setting** updates the variable of one setting.
- **Read Camera Information / Available Settings** reads the menu again, for example after changing the lens.

The choices for the settings come from the camera and appear shortly after connecting. Reopen the button to see them. You can also type a value, but it must be the one the camera uses internally: an aperture is sent as `1366/256`, for example.

Commands that fail are not repeated, as they may still have reached the camera. Check the camera and the log.

## Feedbacks

- **Recording State**: follows the recording actions of this module. Recording started or stopped on the camera itself isn't noticed.
- **Setting Value**: the last value read or set.

## Variables

| Variable          | Value                                               |
| ----------------- | --------------------------------------------------- |
| `recording_state` | Recording or Stopped                                |
| `camera_model`    | Model of the camera                                 |
| `setting_...`     | Last value read or set, such as `setting_iso`       |
| `last_info_type`  | Last information that was read                      |
| `last_info_xml`   | The reply of the camera, up to 4096 characters long |

Only ISO is updated automatically.

## Troubleshooting

Turn on **Log every camera request and response** to see the traffic in the log. Session and camera identifiers are left out. Turn it off again afterwards.
