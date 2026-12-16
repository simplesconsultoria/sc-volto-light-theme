from . import INITIAL_PROFILE
from plone import api

import pytest


@pytest.mark.portal(profiles=[INITIAL_PROFILE])
class TestInitialProfile:
    @pytest.fixture(autouse=True)
    def _setup(self, portal) -> None:
        self.portal = portal

    def test_profile_version(self, profile_last_version):
        """The initial profile is installed."""
        assert profile_last_version(INITIAL_PROFILE) == "1000"

    def test_example_content(self):
        """The example content is imported."""
        documents = api.content.find(context=self.portal, portal_type="Document")
        assert len(documents) > 0

    @pytest.mark.parametrize(
        "key,expected",
        [
            ("name", "Natal"),
            (
                "description",
                "A festive theme with Inter typography and rounded borders.",
            ),
        ],
    )
    def test_natal_theme(self, key: str, expected: str):
        """The initial profile adds the natal theme."""
        value = api.portal.get_registry_record(f"sc.voltolighttheme.theme.natal.{key}")
        assert value == expected

    def test_natal_theme_color_groups(self):
        """The post handler stores the Christmas Color Groups of the natal theme."""
        from sc.voltolighttheme.utils.themes import NATAL_COLOR_GROUPS

        value = api.portal.get_registry_record(
            "sc.voltolighttheme.theme.natal.color_groups"
        )
        assert set(NATAL_COLOR_GROUPS) <= set(value)
