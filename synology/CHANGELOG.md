# Changelog

## 2026.12.0-0001

- en: Update Home Assistant to 2026.12.0 with redesigned cover controls, an improved Energy dashboard and 15 new integrations
- zh-TW: Home Assistant 更新至 2026.12.0，重新設計窗簾與車庫門控制介面、改善能源儀表板並新增 15 個整合
- zh-CN: Home Assistant 更新至 2026.12.0，重新设计窗帘与车库门控制界面、改进能源仪表板并新增 15 个集成
- ja: Home Assistant を 2026.12.0 に更新し、カバー操作画面を刷新、エネルギーダッシュボードを改善し、15 件の統合を追加
- ko: Home Assistant 2026.12.0으로 업데이트해 커버 제어 화면을 개편하고 에너지 대시보드를 개선하며 새 통합 15개를 추가
- de: Home Assistant auf 2026.12.0 aktualisieren mit überarbeiteter Steuerung für Rollläden, einem verbesserten Energie-Dashboard und 15 neuen Integrationen
- fr: Mettre à jour Home Assistant vers 2026.12.0 avec des commandes de volets repensées, un tableau de bord Énergie amélioré et 15 nouvelles intégrations
- es: Actualizar Home Assistant a 2026.12.0 con controles de persianas rediseñados, un panel de energía mejorado y 15 integraciones nuevas
- it: Aggiornare Home Assistant alla versione 2026.12.0 con comandi delle tapparelle riprogettati, una dashboard Energia migliorata e 15 nuove integrazioni

Rebuilt with CLI 0.54.18, SDK/App 0.53.72 and the official Home Assistant
2026.12.0 image, pinned by its multi-platform index digest. See the
[upstream release notes](https://www.home-assistant.io/blog/2026/12/02/release-202612/)
for integration and compatibility changes.

## 2026.11.2-0001: Home Assistant 2026.11.2

Upgrades the official Home Assistant image from 2026.10.4 to 2026.11.2 (pinned by
multi-platform index digest) and merges the matching upstream source tag
unchanged. Home Assistant 2026.11 adds 38 new integrations; 2026.11.1 and
2026.11.2 bring integration and device fixes. CLI 0.53.16, SDK/App 0.53.25,
templates 0.40.1, the bundled OIDC component and the administrator-only policy
are unchanged.

Validation: package unit tests, render check, check, build and inspect, plus
leak scans. Browser, container-runtime and NAS checks were not run for this upgrade.

## 2026.10.4-0009: Installation reliability in Package Center

Rebuilt with CLI 0.53.16 to improve installation reliability in Package Center.
The ingress nginx reload is now declared only for start and stop
(`startstop_restart_services="nginx.service"`); INFO no longer declares
`instuninst_restart_services`, so installing no longer reloads nginx while DSM
is loading package information. SDK/App 0.53.25, templates 0.40.1, the upstream
version, official image and authentication policy are unchanged.

Validation: check, build, inspect comparison with 2026.10.4-0008 and leak scans.
Tests and NAS checks were not run for this rebuild.

## 2026.10.4-0008: Temporary files on disk

Temporary files move from an unbounded memory tmpfs on `/tmp` to SDK disk scratch
(`compose.services.web.scratch: [/tmp]`, with `TMPDIR=/tmp`): a package-UID-owned
mode-0700 directory on the package volume, emptied at every container start. No
memory tmpfs remains. Rebuilt with published SDK/App 0.53.25 (executor 0.53.6) and
CLI 0.52.16. The upstream version, official image and authentication policy are
unchanged. No SDK administrator approval is required; this package has no executor.

Validation: unit and entry tests, render check, check, build, inspect comparison
with 2026.10.4-0007 and leak scans. Device: upgraded from 2026.10.4-0007 on an x86_64
DSM 7.3 NAS; the container started, `/tmp` was a btrfs bind (not tmpfs) with mode
0700 owned by the package UID, writable, and the main page loaded through DSM sign-in.

## 2026.10.4-0007: Sign-in page loading reliability

Improve page loading reliability when signing in with SDK/App 0.53.21 and
CLI 0.52.13. Session admission is shared and parallel asset requests queue.
The upstream version, official image and authentication policy are unchanged.
Check, build, baseline inspect and leak scans only; tests and NAS checks were not run.
No SDK administrator approval is required; this package has no executor.

## 2026.10.4-0006: DSM HTTP sign-in fix

- en-US: Fix DSM sign-in when opened over HTTP
- zh-TW: 修正以 HTTP 開啟時的 DSM 登入
- zh-CN: 修复以 HTTP 打开时的 DSM 登录
- ja-JP: HTTP 経由で開いた際の DSM ログインを修正
- ko-KR: HTTP로 열 때 DSM 로그인 문제 수정
- de-DE: DSM-Anmeldung beim Öffnen über HTTP korrigiert
- fr-FR: Correction de la connexion DSM lors de l’ouverture en HTTP

Built with SDK/App 0.50.7, CLI 0.48.13 and templates 0.40.1.

## 2026.10.4-0004: Install wizard fixes

- en-US: Install wizard: port conflicts only warn; shared folder selection fixed
- zh-TW: 安裝精靈：連接埠衝突僅顯示警告；已修正共用資料夾選擇
- zh-CN: 安装向导：端口冲突仅显示警告；已修复共享文件夹选择
- ja-JP: インストールウィザード：ポートの競合は警告のみ表示し、共有フォルダーの選択を修正
- ko-KR: 설치 마법사: 포트 충돌은 경고만 표시하고 공유 폴더 선택 수정
- de-DE: Installationsassistent: Portkonflikte zeigen nur Warnungen; Auswahl gemeinsamer Ordner korrigiert
- fr-FR: Assistant d’installation : les conflits de ports affichent un avertissement ; sélection des dossiers partagés corrigée

Built with CLI 0.47.4; SDK/App 0.42.0 and templates 0.37.0 remain pinned.
Package check, build, inspect and leak scan only; no tests or NAS checks were run.
Approval retention is unknown; administrator approval may be required after upgrading.

## 2026.10.4-0003: CLI 0.42.2 rebuild

Built with SDK/App 0.42.0, templates 0.37.0, CLI 0.42.2 and executor v0.39.0;
Home Assistant 2026.10.4, the official image and the administrator-only policy
are unchanged. The generated DSM launcher retains its Compose gateway entry;
the native daemon ingress path does not apply to this Compose package.

Approval retention is unknown: the previous released SPK is not a valid
baseline for this CLI. Administrator approval may be required after upgrading.

## 2026.10.4-0002: SDK 0.38.2 rebuild

Built with SDK/App 0.38.2, templates 0.35.5, CLI 0.41.9 and executor v0.38.2;
Home Assistant 2026.10.4 and its official image are unchanged.

- The install wizard selects the gateway HTTPS and OIDC issuer ports
  (defaults 8125 and 8126); the adapter follows the selected issuer port.
- Add the app-open smoke (`npm run e2e:smoke`) for administrator, normal-user
  denial and signed-out access.

## 2026.10.2-0011: Fresh-install Repairs

- Save native country, time zone and unit suggestions during first onboarding;
  request manual setup if location detection is unavailable.
- Remove temporary HTTP YAML before the serving restart and retain the native
  loopback listener and trusted-proxy configuration.
- Add bootstrap regression checks; DSM acceptance remains a release gate.


## 2026.10.2-0009: SDK entry-gate migration

Built with SDK/App/templates 0.32.0, CLI 0.34.0 and executor v0.32.0.
Every request retains the DSM entry gate. No upstream-authenticated path exceptions are enabled in this build.
Protected executor payloads changed: administrator approval is required again after upgrading.
No NAS installation or device acceptance was performed for this rebuild.

## 2026.10.2-0006

- Improve opening the App from the DSM menu and external access settings
- 改善從 DSM 選單開啟 App 與外網存取設定
