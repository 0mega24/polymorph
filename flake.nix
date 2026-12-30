{
  description = "polymorph dev shell";

  # Rule: nixpkgs playwright-driver must have the same version as @playwright/test in pnpm-lock.yaml
  # (now 1.64.1). The browsers are built for one driver version; a mismatch makes Playwright look for a
  # browser revision that is not there. After a @playwright/test bump, move this pin (`nix flake update`)
  # to a nixpkgs where `playwright-driver.version` matches.
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
      ];
      forAll = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAll (pkgs: {
        default = pkgs.mkShell {
          # Node 22 is the CI version. pnpm_10 from nixpkgs switches itself to the `packageManager`
          # version in package.json (pnpm's manage-package-manager-versions).
          packages = [
            pkgs.nodejs_22
            pkgs.pnpm_10
            pkgs.gnumake
            pkgs.typos
          ];
          PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers}";
          PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = "1";
          # WebKit needs an EGL vendor. Hosts without system GL (NixOS VMs, CI containers) have none, and
          # WebKit then exits with "Could not create EGL display". Chromium renders the same with or without it.
          __EGL_VENDOR_LIBRARY_FILENAMES = "${pkgs.mesa}/share/glvnd/egl_vendor.d/50_mesa.json";
          # The same font as CI's runners, with a bold: servers have no fonts, and the README images need them.
          FONTCONFIG_FILE = pkgs.makeFontsConf { fontDirectories = [ pkgs.dejavu_fonts ]; };
        };
      });
    };
}
