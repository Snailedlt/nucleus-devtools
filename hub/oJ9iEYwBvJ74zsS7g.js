Hub.Handler.Version = 1; // Released at https://hub.splitscreen.me/ on Wed Dec 09 2026 23:07:31 GMT+0000 (Coordinated Universal Time).
Hub.Handler.Id = "oJ9iEYwBvJ74zsS7g";
Hub.Maintainer.Name = "birden";
Hub.Maintainer.Id = "rRycxSn253ZCjQy5C";

Game.FileSymlinkExclusions = ["NucleusGraphics.ini", "NucleusGraphicsWrapper.asi", "winmm.dll"];
Game.HandlerInterval = 500;
Game.SymlinkExe = false;
Game.SymlinkGame = true;
Game.SymlinkFolders = false;
Game.ExecutableName = "T3.exe";
Game.ExecutableToLaunch = "launch.bat";
Game.GUID = "Terminator 3 War of the Machines";
Game.GameName = "Terminator 3 War of the Machines";
Game.MaxPlayers = 8;
Game.MaxPlayersOneMonitor = 8;
Game.HideTaskbar = true;
Game.Hook.ForceFocus = true;
Game.Hook.ForceFocusWindowName = "Terminator 3 ( v1.16 Mar 19 2004 - 10:31:09 )";
Game.HasDynamicWindowTitle = true;
Game.Description =
  "My kofi: https://ko-fi.com/birden\n\nSelect/Create a profile then in the Process Picker window choose the process T3. Do this to avoid audio problems.\n\nPress END so each player can control their own screen.\n\nI recommend using vertical split when doing 2 players.";
Game.PauseBetweenProcessGrab = 5;
Game.PauseBetweenStarts = 5;

Game.BackupFiles = ["GameSettings.dat"];
Game.BackupFolders = ["Profiles"];
Game.UseDI8CoopLvlUnlocker = true;
Game.ForceProcessPick = true;

Game.HookSetCursorPos = false;
Game.HookGetCursorPos = false;
Game.HookGetKeyState = false;
Game.HookGetAsyncKeyState = false;
Game.HookGetKeyboardState = false;
Game.HookFilterRawInput = false;
Game.HookFilterMouseMessages = false;
Game.HookUseLegacyInput = false;
Game.HookDontUpdateLegacyInMouseMsg = false;
Game.HookMouseVisibility = false;
Game.SendNormalMouseInput = false;
Game.SendNormalKeyboardInput = false;
Game.SendScrollWheel = false;
Game.ForwardRawKeyboardInput = false;
Game.ForwardRawMouseInput = false;
Game.HookReRegisterRawInput = false;
Game.HookReRegisterRawInputMouse = false;
Game.HookReRegisterRawInputKeyboard = false;
Game.DrawFakeMouseCursor = false;

Game.SupportsMultipleKeyboardsAndMice = true;

Game.ProtoInput.InjectStartup = false;
Game.ProtoInput.InjectRuntime_RemoteLoadMethod = false;
Game.ProtoInput.InjectRuntime_EasyHookMethod = true;
Game.ProtoInput.InjectRuntime_EasyHookStealthMethod = false;

Game.LockInputAtStart = false;
Game.LockInputSuspendsExplorer = true;
Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = true;
Game.LockInputToggleKey = 0x23;

Game.ProtoInput.RenameHandlesHook = false;
Game.ProtoInput.RenameHandles = [];
Game.ProtoInput.RenameNamedPipes = [];

Game.ProtoInput.RegisterRawInputHook = true;
Game.ProtoInput.GetRawInputDataHook = true;
Game.ProtoInput.MessageFilterHook = true;
Game.ProtoInput.GetCursorPosHook = true;
Game.ProtoInput.SetCursorPosHook = true;
Game.ProtoInput.GetKeyStateHook = true;
Game.ProtoInput.GetAsyncKeyStateHook = true;
Game.ProtoInput.GetKeyboardStateHook = true;
Game.ProtoInput.CursorVisibilityHook = true;
Game.ProtoInput.FocusHooks = true;
Game.ProtoInput.ClipCursorHook = true;
Game.ProtoInput.DrawFakeCursor = false;
Game.ProtoInput.ClipCursorHookCreatesFakeClip = true;

Game.ProtoInput.RawInputFilter = true;
Game.ProtoInput.MouseMoveFilter = true;
Game.ProtoInput.MouseActivateFilter = true;
Game.ProtoInput.WindowActivateFilter = true;
Game.ProtoInput.WindowActvateAppFilter = true;
Game.ProtoInput.MouseWheelFilter = true;
Game.ProtoInput.MouseButtonFilter = true;
Game.ProtoInput.KeyboardButtonFilter = true;

Game.ProtoInput.SendMouseWheelMessages = true;
Game.ProtoInput.SendMouseButtonMessages = true;
Game.ProtoInput.SendMouseMovementMessages = true;
Game.ProtoInput.SendKeyboardButtonMessages = true;

Game.ProtoInput.EnableFocusMessageLoop = true;
Game.ProtoInput.FocusLoopIntervalMilliseconds = 15000;
Game.ProtoInput.FocusLoop_WM_ACTIVATE = true;
Game.ProtoInput.FocusLoop_WM_ACTIVATEAPP = true;
Game.ProtoInput.FocusLoop_WM_NCACTIVATE = true;
Game.ProtoInput.FocusLoop_WM_SETFOCUS = true;
Game.ProtoInput.FocusLoop_WM_MOUSEACTIVATE = true;
Game.ProtoInput.BlockedMessages = [0x0008];

var answers1 = ["Yes", "No"];
Game.AddOption("Keep the game aspect ratio?", "'Yes' will add black bars, 'No' will streatch the game", "ar", answers1);

Game.Play = function() {
  var launcher = Context.GetFolder(Nucleus.Folder.InstancedGameFolder) + "\\launch.bat";
  var lines = [
    "@echo off",
    'start "" "' + Context.NucleusFolder + '\\utils\\ForceBindIP\\ForceBindIP.exe" 127.0.0.' + (Context.PlayerID + 1) + ' "' + Context.GetFolder(Nucleus.Folder.InstancedGameFolder) + '\\T3.exe"'
  ];
  Context.WriteTextFile(launcher, lines);

  Context.CopyScriptFolder(Context.GetFolder(Nucleus.Folder.InstancedGameFolder));

  Context.Wait(1000);

  var AR = Context.Options["ar"];
  var FPS = Context.Options["fps"];
  if (AR == "Yes") {
    AR = 1;
  } else {
    AR = 0;
  }

  var savePath = Context.GetFolder(Nucleus.Folder.InstancedGameFolder) + "\\NucleusGraphics.ini";
  Context.ModifySaveFile(savePath, savePath, Nucleus.SaveType.INI, [
    new Nucleus.IniSaveInfo("Window", "Width", Context.Width),
    new Nucleus.IniSaveInfo("Window", "Height", Context.Height),
    new Nucleus.IniSaveInfo("Window", "PosX", Context.PosX),
    new Nucleus.IniSaveInfo("Window", "PosY", Context.PosY),
    new Nucleus.IniSaveInfo("Window", "KeepAspectRatio", AR)
  ]);
};