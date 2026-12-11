# Contributing Guidelines

On upstream `openwrt-xx.yy` stabilization branches, land only bug or security fixes rather than feature upgrades.

Run `python3 ./build/lint-luci.py` and `python3 ./applications/luci-app-clawwrt/test/test_luci_rpcd_offline.py` before submitting changes.
