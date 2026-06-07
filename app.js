/* ==========================================================================
   ApexQR Application Logic
   Features: qr-code-styling integration, dynamic inputs, static EMV PIX
             string generator (with CRC16), file uploading, and PNG/SVG download
   ========================================================================== */

// --- Presets Logo (Local Base64 SVG Data URLs to avoid CORS Canvas taint) ---
const logoPresets = {
    none: "",
    pix: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHJ4PSIyMCIgZmlsbD0iIzMyYjNhMiIvPjxwYXRoIGQ9Ik01MCAyMCBMODAgNTAgTDUwIDgwIEwyMCA1MCBaIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iOCIvPjxwYXRoIGQ9Ik01MCAzNSBMNjUgNTAgTDUwIDY1IEwzNSA1MCBaIiBmaWxsPSIjZmZmZmZmIi8+PC9zdmc+",
    wpp: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNzUuMjE2IDE3NS41NTIiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9Ijg1LjkxNSIgeDI9Ijg2LjUzNSIgeTE9IjMyLjU2NyIgeTI9IjEzNy4wOTIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM1N2QxNjMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMyM2IzM2EiLz48L2xpbmVhckdyYWRpZW50PjxmaWx0ZXIgaWQ9ImEiIHdpZHRoPSIxLjExNSIgaGVpZ2h0PSIxLjExNCIgeD0iLS4wNTciIHk9Ii0uMDU3IiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjMuNTMxIi8+PC9maWx0ZXI+PC9kZWZzPjxwYXRoIGZpbGw9IiNiM2IzYjMiIGQ9Im01NC41MzIgMTM4LjQ1IDIuMjM1IDEuMzI0YzkuMzg3IDUuNTcxIDIwLjE1IDguNTE4IDMxLjEyNiA4LjUyM2guMDIzYzMzLjcwNyAwIDYxLjEzOS0yNy40MjYgNjEuMTUzLTYxLjEzNS4wMDYtMTYuMzM1LTYuMzQ5LTMxLjY5Ni0xNy44OTUtNDMuMjUxQTYwLjc1IDYwLjc1IDAgMCAwIDg3Ljk0IDI1Ljk4M2MtMzMuNzMzIDAtNjEuMTY2IDI3LjQyMy02MS4xNzggNjEuMTNhNjAuOTggNjAuOTggMCAwIDAgOS4zNDkgMzIuNTM1bDEuNDU1IDIuMzEyLTYuMTc5IDIyLjU1OHptLTQwLjgxMSAyMy41NDRMMjQuMTYgMTIzLjg4Yy02LjQzOC0xMS4xNTQtOS44MjUtMjMuODA4LTkuODIxLTM2Ljc3Mi4wMTctNDAuNTU2IDMzLjAyMS03My41NSA3My41NzgtNzMuNTUgMTkuNjgxLjAxIDM4LjE1NCA3LjY2OSA1Mi4wNDcgMjEuNTcyczIxLjUzNyAzMi4zODMgMjEuNTMgNTIuMDM3Yy0uMDE4IDQwLjU1My0zMy4wMjcgNzMuNTUzLTczLjU3OCA3My41NTNoLS4wMzJjLTEyLjMxMy0uMDA1LTI0LjQxMi0zLjA5NC0zNS4xNTktOC45NTR6bTAgMCIgZmlsdGVyPSJ1cmwoI2EpIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEyLjk2NiAxNjEuMjM4IDEwLjQzOS0zOC4xMTRhNzMuNDIgNzMuNDIgMCAwIDEtOS44MjEtMzYuNzcyYy4wMTctNDAuNTU2IDMzLjAyMS03My41NSA3My41NzgtNzMuNTUgMTkuNjgxLjAxIDM4LjE1NCA3LjY2OSA1Mi4wNDcgMjEuNTcyczIxLjUzNyAzMi4zODMgMjEuNTMgNTIuMDM3Yy0uMDE4IDQwLjU1My0zMy4wMjcgNzMuNTUzLTczLjU3OCA3My41NTNoLS4wMzJjLTEyLjMxMy0uMDA1LTI0LjQxMi0zLjA5NC0zNS4xNTktOC45NTR6Ii8+PHBhdGggZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudDE3ODApIiBkPSJNODcuMTg0IDI1LjIyN2MtMzMuNzMzIDAtNjEuMTY2IDI3LjQyMy02MS4xNzggNjEuMTNhNjAuOTggNjAuOTggMCAwIDAgOS4zNDkgMzIuNTM1bDEuNDU1IDIuMzEyLTYuMTc5IDIyLjU1OSAyMy4xNDYtNi4wNjkgMi4yMzUgMS4zMjRjOS4zODcgNS41NzEgMjAuMTUgOC41MTggMzEuMTI2IDguNTI0aC4wMjNjMzMuNzA3IDAgNjEuMTQtMjcuNDI2IDYxLjE1My02MS4xMzVhNjAuNzUgNjAuNzUgMCAwIDAtMTcuODk1LTQzLjI1MSA2MC43NSA2MC43NSAwIDAgMC00My4yMzUtMTcuOTI5eiIvPjxwYXRoIGZpbGw9InVybCgjYikiIGQ9Ik04Ny4xODQgMjUuMjI3Yy0zMy43MzMgMC02MS4xNjYgMjcuNDIzLTYxLjE3OCA2MS4xM2E2MC45OCA2MC45OCAwIDAgMCA5LjM0OSAzMi41MzVsMS40NTUgMi4zMTMtNi4xNzkgMjIuNTU4IDIzLjE0Ni02LjA2OSAyLjIzNSAxLjMyNGM5LjM4NyA1LjU3MSAyMC4xNSA4LjUxNyAzMS4xMjYgOC41MjNoLjAyM2MzMy43MDcgMCA2MS4xNC0yNy40MjYgNjEuMTUzLTYxLjEzNWE2MC43NSA2MC43NSAwIDAgMC0xNy44OTUtNDMuMjUxIDYwLjc1IDYwLjc1IDAgMCAwLTQzLjIzNS0xNy45Mjh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNjguNzcyIDU1LjYwM2MtMS4zNzgtMy4wNjEtMi44MjgtMy4xMjMtNC4xMzctMy4xNzZsLTMuNTI0LS4wNDNjLTEuMjI2IDAtMy4yMTguNDYtNC45MDIgMi4zcy02LjQzNSA2LjI4Ny02LjQzNSAxNS4zMzIgNi41ODggMTcuNzg1IDcuNTA2IDE5LjAxMyAxMi43MTggMjAuMzgxIDMxLjQwNSAyNy43NWMxNS41MjkgNi4xMjQgMTguNjg5IDQuOTA2IDIyLjA2MSA0LjZzMTAuODc3LTQuNDQ3IDEyLjQwOC04Ljc0IDEuNTMyLTcuOTcxIDEuMDczLTguNzQtMS42ODUtMS4yMjYtMy41MjUtMi4xNDYtMTAuODc3LTUuMzY3LTEyLjU2Mi01Ljk4MS0yLjkxLS45MTktNC4xMzcuOTIxLTQuNzQ2IDUuOTc5LTUuODE5IDcuMjA2LTIuMTQ0IDEuMzgxLTMuOTg0LjQ2Mi03Ljc2LTIuODYxLTE0Ljc4NC05LjEyNGMtNS40NjUtNC44NzMtOS4xNTQtMTAuODkxLTEwLjIyOC0xMi43M3MtLjExNC0yLjgzNS44MDgtMy43NTFjLjgyNS0uODI0IDEuODM4LTIuMTQ3IDIuNzU5LTMuMjJzMS4yMjQtMS44NCAxLjgzNi0zLjA2NS4zMDctMi4zMDEtLjE1My0zLjIyLTQuMDMyLTEwLjAxMS01LjY2Ni0xMy42NDciLz48L3N2Zz4=",
    insta: "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMzIuMDA0IiBoZWlnaHQ9IjEzMiIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgoJPGRlZnM+CgkJPGxpbmVhckdyYWRpZW50IGlkPSJiIj4KCQkJPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMzc3MWM4Ii8+CgkJCTxzdG9wIHN0b3AtY29sb3I9IiMzNzcxYzgiIG9mZnNldD0iLjEyOCIvPgoJCQk8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2MGYiIHN0b3Atb3BhY2l0eT0iMCIvPgoJCTwvbGluZWFyR3JhZGllbnQ+CgkJPGxpbmVhckdyYWRpZW50IGlkPSJhIj4KCQkJPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmQ1Ii8+CgkJCTxzdG9wIG9mZnNldD0iLjEiIHN0b3AtY29sb3I9IiNmZDUiLz4KCQkJPHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iI2ZmNTQzZSIvPgoJCQk8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjODM3YWIiLz4KCQk8L2xpbmVhckdyYWRpZW50PgoJCTxyYWRpYWxHcmFkaWVudCBpZD0iYyIgY3g9IjE1OC40MjkiIGN5PSI1NzguMDg4IiByPSI2NSIgeGxpbms6aHJlZj0iI2EiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KDAgLTEuOTgxOTggMS44NDM5IDAgLTEwMzEuNDAyIDQ1NC4wMDQpIiBmeD0iMTU4LjQyOSIgZnk9IjU3OC4wODgiLz4KCQk8cmFkaWFsR3JhZGllbnQgaWQ9ImQiIGN4PSIxNDcuNjk0IiBjeT0iNDczLjQ1NSIgcj0iNjUiIHhsaW5rOmhyZWY9IiNiIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguMTczOTQgLjg2ODcyIC0zLjU4MTggLjcxNzE4IDE2NDguMzQ4IC00NTguNDkzKSIgZng9IjE0Ny42OTQiIGZ5PSI0NzMuNDU1Ii8+Cgk8L2RlZnM+Cgk8cGF0aCBmaWxsPSJ1cmwoI2MpIiBkPSJNNjUuMDMgMEMzNy44ODggMCAyOS45NS4wMjggMjguNDA3LjE1NmMtNS41Ny40NjMtOS4wMzYgMS4zNC0xMi44MTIgMy4yMi0yLjkxIDEuNDQ1LTUuMjA1IDMuMTItNy40NyA1LjQ2OEM0IDEzLjEyNiAxLjUgMTguMzk0LjU5NSAyNC42NTZjLS40NCAzLjA0LS41NjggMy42Ni0uNTk0IDE5LjE4OC0uMDEgNS4xNzYgMCAxMS45ODggMCAyMS4xMjUgMCAyNy4xMi4wMyAzNS4wNS4xNiAzNi41OS40NSA1LjQyIDEuMyA4LjgzIDMuMSAxMi41NiAzLjQ0IDcuMTQgMTAuMDEgMTIuNSAxNy43NSAxNC41IDIuNjguNjkgNS42NCAxLjA3IDkuNDQgMS4yNSAxLjYxLjA3IDE4LjAyLjEyIDM0LjQ0LjEyIDE2LjQyIDAgMzIuODQtLjAyIDM0LjQxLS4xIDQuNC0uMjA3IDYuOTU1LS41NSA5Ljc4LTEuMjggNy43OS0yLjAxIDE0LjI0LTcuMjkgMTcuNzUtMTQuNTMgMS43NjUtMy42NCAyLjY2LTcuMTggMy4wNjUtMTIuMzE3LjA4OC0xLjEyLjEyNS0xOC45NzcuMTI1LTM2LjgxIDAtMTcuODM2LS4wNC0zNS42Ni0uMTI4LTM2Ljc4LS40MS01LjIyLTEuMzA1LTguNzMtMy4xMjctMTIuNDQtMS40OTUtMy4wMzctMy4xNTUtNS4zMDUtNS41NjUtNy42MjRDMTE2LjkgNCAxMTEuNjQgMS41IDEwNS4zNzIuNTk2IDEwMi4zMzUuMTU3IDEwMS43My4wMjcgODYuMTkgMEg2NS4wM3oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEuMDA0IDEpIi8+Cgk8cGF0aCBmaWxsPSJ1cmwoI2QpIiBkPSJNNjUuMDMgMEMzNy44ODggMCAyOS45NS4wMjggMjguNDA3LjE1NmMtNS41Ny40NjMtOS4wMzYgMS4zNC0xMi44MTIgMy4yMi0yLjkxIDEuNDQ1LTUuMjA1IDMuMTItNy40NyA1LjQ2OEM0IDEzLjEyNiAxLjUgMTguMzk0LjU5NSAyNC42NTZjLS40NCAzLjA0LS41NjggMy42Ni0uNTk0IDE5LjE4OC0uMDEgNS4xNzYgMCAxMS45ODggMCAyMS4xMjUgMCAyNy4xMi4wMyAzNS4wNS4xNiAzNi41OS40NSA1LjQyIDEuMyA4LjgzIDMuMSAxMi41NiAzLjQ0IDcuMTQgMTAuMDEgMTIuNSAxNy43NSAxNC41IDIuNjguNjkgNS42NCAxLjA3IDkuNDQgMS4yNSAxLjYxLjA3IDE4LjAyLjEyIDM0LjQ0LjEyIDE2LjQyIDAgMzIuODQtLjAyIDM0LjQxLS4xIDQuNC0uMjA3IDYuOTU1LS41NSA5Ljc4LTEuMjggNy43OS0yLjAxIDE0LjI0LTcuMjkgMTcuNzUtMTQuNTMgMS43NjUtMy42NCAyLjY2LTcuMTggMy4wNjUtMTIuMzE3LjA4OC0xLjEyLjEyNS0xOC45NzcuMTI1LTM2LjgxIDAtMTcuODM2LS4wNC0zNS42Ni0uMTI4LTM2Ljc4LS40MS01LjIyLTEuMzA1LTguNzMtMy4xMjctMTIuNDQtMS40OTUtMy4wMzctMy4xNTUtNS4zMDUtNS41NjUtNy42MjRDMTE2LjkgNCAxMTEuNjQgMS41IDEwNS4zNzIuNTk2IDEwMi4zMzUuMTU3IDEwMS43My4wMjcgODYuMTkgMEg2NS4wM3oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEuMDA0IDEpIi8+Cgk8cGF0aCBmaWxsPSIjZmZmIiBkPSJNNjYuMDA0IDE4Yy0xMy4wMzYgMC0xNC42NzIuMDU3LTE5Ljc5Mi4yOS01LjExLjIzNC04LjU5OCAxLjA0My0xMS42NSAyLjIzLTMuMTU3IDEuMjI2LTUuODM1IDIuODY2LTguNTAzIDUuNTM1LTIuNjcgMi42NjgtNC4zMSA1LjM0Ni01LjU0IDguNTAyLTEuMTkgMy4wNTMtMiA2LjU0Mi0yLjIzIDExLjY1QzE4LjA2IDUxLjMyNyAxOCA1Mi45NjQgMTggNjZzLjA1OCAxNC42NjcuMjkgMTkuNzg3Yy4yMzUgNS4xMSAxLjA0NCA4LjU5OCAyLjIzIDExLjY1IDEuMjI3IDMuMTU3IDIuODY3IDUuODM1IDUuNTM2IDguNTAzIDIuNjY3IDIuNjcgNS4zNDUgNC4zMTQgOC41IDUuNTQgMy4wNTQgMS4xODcgNi41NDMgMS45OTYgMTEuNjUyIDIuMjMgNS4xMi4yMzMgNi43NTUuMjkgMTkuNzkuMjkgMTMuMDM3IDAgMTQuNjY4LS4wNTcgMTkuNzg4LS4yOSA1LjExLS4yMzQgOC42MDItMS4wNDMgMTEuNjU2LTIuMjMgMy4xNTYtMS4yMjYgNS44My0yLjg3IDguNDk3LTUuNTQgMi42Ny0yLjY2OCA0LjMxLTUuMzQ2IDUuNTQtOC41MDIgMS4xOC0zLjA1MyAxLjk5LTYuNTQyIDIuMjMtMTEuNjUuMjMtNS4xMi4yOS02Ljc1Mi4yOS0xOS43ODggMC0xMy4wMzYtLjA2LTE0LjY3Mi0uMjktMTkuNzkyLS4yNC01LjExLTEuMDUtOC41OTgtMi4yMy0xMS42NS0xLjIzLTMuMTU3LTIuODctNS44MzUtNS41NC04LjUwMy0yLjY3LTIuNjctNS4zNC00LjMxLTguNS01LjUzNS0zLjA2LTEuMTg3LTYuNTUtMS45OTYtMTEuNjYtMi4yMy01LjEyLS4yMzMtNi43NS0uMjktMTkuNzktLjI5em0tNC4zMDYgOC42NWMxLjI3OC0uMDAyIDIuNzA0IDAgNC4zMDYgMCAxMi44MTYgMCAxNC4zMzUuMDQ2IDE5LjM5Ni4yNzYgNC42OC4yMTQgNy4yMi45OTYgOC45MTIgMS42NTMgMi4yNC44NyAzLjgzNyAxLjkxIDUuNTE2IDMuNTkgMS42OCAxLjY4IDIuNzIgMy4yOCAzLjU5MiA1LjUyLjY1NyAxLjY5IDEuNDQgNC4yMyAxLjY1MyA4LjkxLjIzIDUuMDYuMjggNi41OC4yOCAxOS4zOXMtLjA1IDE0LjMzLS4yOCAxOS4zOWMtLjIxNCA0LjY4LS45OTYgNy4yMi0xLjY1MyA4LjkxLS44NyAyLjI0LTEuOTEyIDMuODM1LTMuNTkyIDUuNTE0LTEuNjggMS42OC0zLjI3NSAyLjcyLTUuNTE2IDMuNTktMS42OS42Ni00LjIzMiAxLjQ0LTguOTEyIDEuNjU0LTUuMDYuMjMtNi41OC4yOC0xOS4zOTYuMjgtMTIuODE3IDAtMTQuMzM2LS4wNS0xOS4zOTYtLjI4LTQuNjgtLjIxNi03LjIyLS45OTgtOC45MTMtMS42NTUtMi4yNC0uODctMy44NC0xLjkxLTUuNTItMy41OS0xLjY4LTEuNjgtMi43Mi0zLjI3Ni0zLjU5Mi01LjUxNy0uNjU3LTEuNjktMS40NC00LjIzLTEuNjUzLTguOTEtLjIzLTUuMDYtLjI3Ni02LjU4LS4yNzYtMTkuMzk4cy4wNDYtMTQuMzMuMjc2LTE5LjM5Yy4yMTQtNC42OC45OTYtNy4yMiAxLjY1My04LjkxMi44Ny0yLjI0IDEuOTEyLTMuODQgMy41OTItNS41MiAxLjY4LTEuNjggMy4yOC0yLjcyIDUuNTItMy41OTIgMS42OTItLjY2IDQuMjMzLTEuNDQgOC45MTMtMS42NTUgNC40MjgtLjIgNi4xNDQtLjI2IDE1LjA5LS4yN3ptMjkuOTI4IDcuOTdjLTMuMTggMC01Ljc2IDIuNTc3LTUuNzYgNS43NTggMCAzLjE4IDIuNTggNS43NiA1Ljc2IDUuNzYgMy4xOCAwIDUuNzYtMi41OCA1Ljc2LTUuNzYgMC0zLjE4LTIuNTgtNS43Ni01Ljc2LTUuNzZ6bS0yNS42MjIgNi43M2MtMTMuNjEzIDAtMjQuNjUgMTEuMDM3LTI0LjY1IDI0LjY1IDAgMTMuNjEzIDExLjAzNyAyNC42NDUgMjQuNjUgMjQuNjQ1Qzc5LjYxNyA5MC42NDUgOTAuNjUgNzkuNjEzIDkwLjY1IDY2Uzc5LjYxNiA0MS4zNSA2Ni4wMDMgNDEuMzV6bTAgOC42NWM4LjgzNiAwIDE2IDcuMTYzIDE2IDE2IDAgOC44MzYtNy4xNjQgMTYtMTYgMTYtOC44MzcgMC0xNi03LjE2NC0xNi0xNiAwLTguODM3IDcuMTYzLTE2IDE2LTE2eiIvPgo8L3N2Zz4="
};

// --- Active State ---
let currentMode = "text"; // text or pix
let selectedFormat = "png"; // png or svg
let selectedPresetLogo = "none";
let customUploadedLogo = "";

// --- Instantiating qr-code-styling library ---
const qrCode = new QRCodeStyling({
    width: 280,
    height: 280,
    type: "canvas",
    data: "https://apexqr.com",
    image: "",
    dotsOptions: {
        color: "#0f1115",
        type: "square"
    },
    backgroundOptions: {
        color: "#ffffff"
    },
    cornersSquareOptions: {
        color: "#0f1115",
        type: "square"
    },
    cornersDotOptions: {
        color: "#0f1115",
        type: "square"
    },
    imageOptions: {
        margin: 6,
        imageSize: 0.4
    }
});

// --- DOM Cache Elements ---
const DOM = {
    // Mode Switching
    tabBtns: document.querySelectorAll('.mode-tabs .tab-btn'),
    inputPanels: document.querySelectorAll('.input-panel'),
    textInput: document.getElementById('textInput'),
    pixPayloadPanel: document.getElementById('pixPayloadPanel'),
    pixPayloadText: document.getElementById('pixPayloadText'),
    
    // PIX Inputs
    pixKeyType: document.getElementById('pixKeyType'),
    pixKey: document.getElementById('pixKey'),
    pixName: document.getElementById('pixName'),
    pixCity: document.getElementById('pixCity'),
    pixAmount: document.getElementById('pixAmount'),
    pixTxid: document.getElementById('pixTxid'),
    
    // Style Settings
    dotColor: document.getElementById('dotColor'),
    bgColor: document.getElementById('bgColor'),
    eyeOuterColor: document.getElementById('eyeOuterColor'),
    eyeInnerColor: document.getElementById('eyeInnerColor'),
    dotType: document.getElementById('dotType'),
    eyeOuterType: document.getElementById('eyeOuterType'),
    eyeInnerType: document.getElementById('eyeInnerType'),
    
    // Logo Presets & Uploads
    logoPresetBtns: document.querySelectorAll('.logo-preset-btn'),
    logoUpload: document.getElementById('logoUpload'),
    
    // Accordions
    accordionItems: document.querySelectorAll('.accordion-item'),
    
    // Export Actions
    formatBtns: document.querySelectorAll('.format-btn'),
    downloadBtn: document.getElementById('downloadBtn'),
    copyPixBtn: document.getElementById('copyPixBtn'),
    
    // Toast
    successToast: document.getElementById('successToast'),
    toastTitle: document.getElementById('toastTitle'),
    toastMessage: document.getElementById('toastMessage')
};

// --- App Initializer ---
document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    setupEventListeners();
    setupAccordions();
    
    // Render QR Code inside target container
    qrCode.append(document.getElementById("canvas-container"));
    
    // Trigger initial render
    updateQRCode();
});

// --- Synthesizer Chime Utility ---
function playChime(type = 'success') {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        if (type === 'success') {
            osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
            gain.gain.setValueAtTime(0.12, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
            osc.start();
            osc.stop(ctx.currentTime + 0.25);
        } else if (type === 'click') {
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            gain.gain.setValueAtTime(0.02, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
            osc.start();
            osc.stop(ctx.currentTime + 0.05);
        }
    } catch (e) {}
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Mode Switching Tabs (Text vs PIX)
    DOM.tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            playChime('click');
            DOM.tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentMode = btn.getAttribute('data-mode');
            DOM.inputPanels.forEach(panel => {
                panel.classList.toggle('active', panel.getAttribute('id') === `panel-${currentMode}`);
            });
            
            // Toggle visibility of PIX payload panel
            DOM.pixPayloadPanel.style.display = currentMode === 'pix' ? 'block' : 'none';
            if (currentMode === 'pix') DOM.pixPayloadPanel.classList.add('glow-accent');
            else DOM.pixPayloadPanel.classList.remove('glow-accent');
            
            updateQRCode();
        });
    });

    // Content inputs real-time rendering
    DOM.textInput.addEventListener('input', updateQRCode);
    const pixInputs = [DOM.pixKeyType, DOM.pixKey, DOM.pixName, DOM.pixCity, DOM.pixAmount, DOM.pixTxid];
    pixInputs.forEach(input => input.addEventListener('input', updateQRCode));

    // Style adjustments inputs
    const styleInputs = [DOM.dotColor, DOM.bgColor, DOM.eyeOuterColor, DOM.eyeInnerColor, DOM.dotType, DOM.eyeOuterType, DOM.eyeInnerType];
    styleInputs.forEach(input => input.addEventListener('input', updateQRCode));

    // Logo Presets select
    DOM.logoPresetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            playChime('click');
            DOM.logoPresetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedPresetLogo = btn.getAttribute('data-preset');
            
            // Reset custom uploaded logo if a preset is clicked
            customUploadedLogo = "";
            DOM.logoUpload.value = "";
            
            updateQRCode();
        });
    });

    // Custom Logo File upload
    DOM.logoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            customUploadedLogo = event.target.result; // base64 DataURL
            
            // Remove selection on presets
            DOM.logoPresetBtns.forEach(b => b.classList.remove('active'));
            selectedPresetLogo = "none";
            
            updateQRCode();
        };
        reader.readAsDataURL(file);
    });

    // Export formats selection (PNG vs SVG)
    DOM.formatBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            playChime('click');
            DOM.formatBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedFormat = btn.getAttribute('data-format');
        });
    });

    // Download file action
    DOM.downloadBtn.addEventListener('click', () => {
        playChime('success');
        const filename = currentMode === 'pix' ? 'pagamento-pix' : 'qrcode-apex';
        qrCode.download({
            name: filename,
            extension: selectedFormat
        });
    });

    // Copy PIX payload string to clipboard
    DOM.copyPixBtn.addEventListener('click', () => {
        const payloadText = DOM.pixPayloadText.value;
        if (!payloadText) {
            alert("Preencha os campos obrigatórios do Pix para gerar o código.");
            return;
        }
        
        navigator.clipboard.writeText(payloadText).then(() => {
            // Show toast notify
            DOM.toastTitle.textContent = "Pix Copiado!";
            DOM.toastMessage.textContent = "Pronto para colar no aplicativo do banco.";
            DOM.successToast.classList.add('show');
            playChime('success');
            
            setTimeout(() => {
                DOM.successToast.classList.remove('show');
            }, 3000);
        });
    });
}

// --- Accordion Panels Controller ---
function setupAccordions() {
    DOM.accordionItems.forEach(item => {
        const trigger = item.querySelector('.accordion-trigger');
        trigger.addEventListener('click', () => {
            playChime('click');
            const isOpen = item.classList.contains('open');
            DOM.accordionItems.forEach(i => i.classList.remove('open'));
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });
}

// --- Core QR Code Update & Engine Rendering ---
function updateQRCode() {
    let payload = "";
    
    if (currentMode === "text") {
        payload = DOM.textInput.value.trim();
        if (!payload) payload = "https://apexqr.com"; // default placeholder
    } else {
        // Calculate dynamic PIX EMV payload
        payload = generatePixString();
        DOM.pixPayloadText.value = payload;
    }

    // Determine logo file to embed
    let logoImage = "";
    if (customUploadedLogo) {
        logoImage = customUploadedLogo;
    } else if (selectedPresetLogo !== "none") {
        logoImage = logoPresets[selectedPresetLogo];
    }

    // Update qr-code-styling instance details
    qrCode.update({
        data: payload,
        image: logoImage,
        dotsOptions: {
            color: DOM.dotColor.value,
            type: DOM.dotType.value
        },
        backgroundOptions: {
            color: DOM.bgColor.value
        },
        cornersSquareOptions: {
            color: DOM.eyeOuterColor.value,
            type: DOM.eyeOuterType.value
        },
        cornersDotOptions: {
            color: DOM.eyeInnerColor.value,
            type: DOM.eyeInnerType.value
        }
    });
}

// --- Real Static PIX Payload Generator (EMV Standard) ---
function generatePixString() {
    const keyType = DOM.pixKeyType.value;
    let rawKey = DOM.pixKey.value.trim();
    const receiverName = DOM.pixName.value.trim();
    const city = DOM.pixCity.value.trim();
    const rawAmount = parseFloat(DOM.pixAmount.value) || 0;
    const txid = DOM.pixTxid.value.trim() || "***";

    // Required field validation check
    if (!rawKey || !receiverName || !city) {
        return "";
    }

    // Format PIX Key based on its type
    let formattedKey = rawKey;
    if (keyType === "telefone") {
        // Add country code 55 prefix if not present and remove special characters
        formattedKey = rawKey.replace(/\D/g, "");
        if (formattedKey.length === 11 && !formattedKey.startsWith("55")) {
            formattedKey = "55" + formattedKey;
        }
    } else if (keyType === "cpf" || keyType === "cnpj") {
        formattedKey = rawKey.replace(/\D/g, "");
    }

    // EMV standard key-value blocks padding padding-pad helper
    const pad = (id, str) => id + String(str.length).padStart(2, "0") + str;

    // Sub-fields for Merchant Account Info (ID 26)
    const gui = "br.gov.bcb.pix";
    const subFields = pad("00", gui) + pad("01", formattedKey);
    
    // Main EMV Elements
    let payload = pad("00", "01"); // Payload Format Indicator
    payload += pad("26", subFields); // Merchant Account Information - PIX
    payload += pad("52", "0000"); // Merchant Category Code
    payload += pad("53", "986"); // Transaction Currency (BRL = 986)
    
    if (rawAmount > 0) {
        payload += pad("54", rawAmount.toFixed(2)); // Transaction Amount
    }
    
    payload += pad("58", "BR"); // Country Code
    
    // Normalize and uppercase Merchant Name & City (Remove special chars/accents for bank standard compatibility)
    const cleanName = removeAccents(receiverName).toUpperCase();
    const cleanCity = removeAccents(city).toUpperCase();
    
    payload += pad("59", cleanName); // Merchant Name
    payload += pad("60", cleanCity); // Merchant City
    
    // Transaction ID Sub-fields (ID 62)
    const subTxid = pad("05", txid.toUpperCase());
    payload += pad("62", subTxid); // Additional Data Field (TXID)
    
    // 63: CRC16 code start block
    payload += "6304";
    
    // Calculate CRC16 CCITT checksum of the payload up to this point
    const checksum = calculateCRC16(payload);
    payload += checksum;
    
    return payload;
}

// --- CRC16/CCITT Calculation Algorithm ---
function calculateCRC16(str) {
    let crc = 0xFFFF;
    const polynomial = 0x1021;
    
    for (let i = 0; i < str.length; i++) {
        const charCode = str.charCodeAt(i);
        for (let j = 0; j < 8; j++) {
            const bit = ((charCode >> (7 - j) & 1) === 1);
            const c15 = ((crc >> 15 & 1) === 1);
            crc <<= 1;
            if (c15 ^ bit) {
                crc ^= polynomial;
            }
        }
    }
    
    crc &= 0xFFFF;
    return crc.toString(16).toUpperCase().padStart(4, '0');
}

// --- Accent removal helper for PIX EMV compatibility ---
function removeAccents(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
