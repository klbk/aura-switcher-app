# Security

AURA Switcher sees what you type, so security reports matter.

Please report vulnerabilities **privately**: use GitHub's [private vulnerability reporting](https://github.com/klbk/aura-switcher-app/security/advisories/new) or email auraswitcher@gmail.com (not in a public issue). Include the version, OS and steps to reproduce. Please don't include real passwords or personal text.

Supported: the latest release (see the [releases](https://github.com/klbk/aura-switcher/releases)). We'll reply as soon as we can and credit you in the fix if you wish.

**Linux (beta):** the Linux version needs a udev rule (`linux/70-aura-switcher.rules`) that lets any program of the user read the keyboard and type into any window while that user's session is active. Install it only if you accept that; how to remove it is in [docs/linux.md](docs/linux.md). The Linux build is community-maintained and built from source only: we publish no Linux binaries.
