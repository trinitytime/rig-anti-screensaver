# rig-anti-screensaver

[Rig](https://github.com/trinitytime/rig) 플러그인입니다. 켜져 있는 동안 240초마다 키를 눌러 화면 보호기와 자동 잠금을 막습니다.

| OS | 방법 |
|----|------|
| Windows | `Scroll Lock`을 누르고, 켜져 있으면 한 번 더 눌러 끕니다. |
| Linux (X11) | `xdotool`로 `Scroll_Lock`을 누르고, 켜져 있으면 한 번 더 눌러 끕니다. `xdotool`과 `xset`이 필요합니다. |
| macOS | `caffeinate -u`로 사용자 활동을 알립니다. |

Windows 외에는 실제 기기에서 확인하지 못했습니다.

## 릴리스

`package.json`의 `version`을 올리고 같은 버전의 태그를 push하면 워크플로가 `anti-screensaver.zip`과 `manifest.json`을 만들어 release를 올립니다.

```sh
git tag v0.1.0 && git push origin v0.1.0
```
