{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { nixpkgs, flake-utils, ... }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
        langPackages =
          if builtins.pathExists ./lang.nix
          then import ./lang.nix { inherit pkgs; }
          else [ ];
      in
      {
        devShells.default = pkgs.mkShell {
          packages = [
            pkgs.just
            pkgs.lefthook
            pkgs.actionlint pkgs.markdownlint-cli2 pkgs.yamllint pkgs.gitleaks
          ] ++ langPackages;
        };
      }
    );
}
