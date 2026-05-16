Set WshShell = CreateObject("WScript.Shell")
Set WshEnv = WshShell.Environment("PROCESS")
WshShell.CurrentDirectory = "C:\Users\CH\Desktop\AI WRAPPER"

' Use full paths
nodePath = "C:\Program Files\nodejs\node.exe"
nextPath = "C:\Users\CH\Desktop\AI WRAPPER\node_modules\next\dist\bin\next"

cmd = "cmd.exe /c " & nodePath & " " & nextPath & " dev -p 3000 > server.log 2>&1"
WshShell.Run cmd, 0, False

WScript.Sleep 5000
WshShell.Run "cmd.exe /c start http://localhost:3000", 1, False
