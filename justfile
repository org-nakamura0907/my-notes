import? 'lang.just'

default:
    @just --list

setup:
    lefthook install

lint-common:
    actionlint
    markdownlint-cli2 "**/*.md"
    yamllint .
    gitleaks git
