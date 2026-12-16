from . import DEFAULT_PROFILE
from demo import PACKAGE_NAME
from plone import api

import pytest


class TestSetupInstall:
    @pytest.fixture(autouse=True)
    def _setup(self, portal) -> None:
        self.portal = portal

    def test_demo_installed(self, installer):
        """The demo project is installed."""
        assert installer.is_product_installed(PACKAGE_NAME) is True

    def test_addon_installed(self):
        """The default profile of the demo installs the add-on."""
        assert api.addon.get("sc.voltolighttheme").flags == ["installed"]

    def test_browserlayer(self, browser_layers):
        """Test that IBrowserLayer is registered."""
        from demo.interfaces import IBrowserLayer

        assert IBrowserLayer in browser_layers

    def test_latest_version(self, profile_last_version):
        """Test latest version of default profile."""
        assert profile_last_version(DEFAULT_PROFILE) == "1000"
