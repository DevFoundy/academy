#!/bin/bash
# Usage: csc-check.sh out.dll file1.cs [file2.cs ...]  — compile C# against Unity 6000.7.0f1 assemblies (no Unity licence needed)
U="/Applications/Unity/Hub/Editor/6000.7.0f1/Unity.app/Contents/Resources/Scripting"
# UNITY_REF_WORKDIR/unity-ref/: folder holding Unity.InputSystem.dll, UnityEngine.UI.dll, Unity.TextMeshPro.dll
# (copy them from any 6000.7.0f1 project's Library/ScriptAssemblies).
S="${UNITY_REF_WORKDIR:?set UNITY_REF_WORKDIR to a folder containing unity-ref/}"
OUT=$1; shift
REFS="-r:$U/NetStandard/ref/2.1.0/netstandard.dll"
for d in "$U"/Managed/UnityEngine/UnityEngine*.dll; do REFS="$REFS -r:$d"; done
for d in "$S"/unity-ref/*.dll; do REFS="$REFS -r:$d"; done
"$U/DotNetSdk/dotnet" "$U/DotNetSdk/sdk/10.0.303/Roslyn/bincore/csc.dll" -nologo -noconfig -nostdlib -t:library -langversion:9 -nowarn:1701,1702 $REFS -out:"$OUT" "$@"
