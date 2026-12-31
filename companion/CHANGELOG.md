# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Support for cameras that ask for permission to connect, such as the S5II and S5IIX.
- Actions for ISO, exposure, focus, photo style and video quality, with the choices read from the camera.
- Feedback and variables for these settings, and a variable for the camera model.
- Hostnames can be used as the address.

### Changed

- The recording state changes when the camera accepts the command, not when the button is pressed.
- Moved to the current Companion module API.

### Fixed

- The recording actions work again.

## [1.0.0]

- Last release for Companion 2.
