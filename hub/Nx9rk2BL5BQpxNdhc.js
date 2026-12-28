Hub.Handler.Version = 1; // Released at https://hub.splitscreen.me/ on Thu Dec 31 2026 02:50:05 GMT+0000 (Coordinated Universal Time).
Hub.Handler.Id = "Nx9rk2BL5BQpxNdhc";
Hub.Maintainer.Name = "birden";
Hub.Maintainer.Id = "rRycxSn253ZCjQy5C";

Game.FileSymlinkExclusions = ["steam_api64.dll"];
Game.DirSymlinkExclusions = ["Data\\F4SE\\Plugins\\F4Multiplayer", "Data\\F4Multiplayer", "Data\\Interface\\F4Multiplayer"];

Game.FileSymlinkCopyInstead = ["f4se_1_11_240.dll", "f4se_loader.exe", "F4Multiplayer.dll", "F4Multiplayer.ini", "version-1-11-240-0.bin", "Fallout4.cdx", "Fallout4.esm"];
Game.ExecutableContext = ["f4se_loader.exe"];
Game.HandlerInterval = 500;
Game.SymlinkExe = false;
Game.SymlinkGame = true;
Game.SymlinkFolders = true;
Game.ExecutableName = "Fallout4.exe";
Game.ExecutableToLaunch = "f4se_loader.exe";
Game.SteamID = "377160";
Game.GUID = "Fallout 4";
Game.GameName = "Fallout 4 (F4Multiplayer)";
Game.MaxPlayers = 8;
Game.MaxPlayersOneMonitor = 8;
Game.Hook.ForceFocus = false;
Game.Hook.ForceFocusWindowName = "Fallout4";
Game.Hook.DInputEnabled = false;
Game.Hook.XInputEnabled = false;
Game.Hook.XInputReroute = false;
Game.Hook.CustomDllEnabled = false;
Game.XInputPlusDll = [];
Game.Description =
  "Tutorial/Showcase: https://www.youtube.com/watch?v=G1AixrQPocE\n\nF4Multiplayer install guide and nexusmods: https://github.com/Jolley71717/F4Multiplayer/blob/main/dist/INSTALL.md / https://www.nexusmods.com/fallout4/mods/109812?tab=description . Install it manually in the game folder\n\nAfter all the instances have launched, resized and positioned correctly, press the END key once to lock the input for all instances to have their own working cursor and keyboard. You need to left click each mouse to make the emulated cursors appear after locking the input. Press the END key again to unlock the input when you finish playing. You can also use CTRL+Q to close Nucleus and all its instances when the input is unlocked.";
Game.PauseBetweenProcessGrab = 5;
Game.PauseBetweenStarts = 8;

Game.RefreshWindowAfterStart = true;
Game.HideTaskbar = true;

Game.UseNucleusEnvironment = true;
Game.UserProfileConfigPath = "Documents\\My Games\\Fallout4";
Game.SteamlessPatch = ["false", "", "5500"];

//USS deprecated options:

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

//ProtoInput:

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

Game.ProtoInput.RegisterRawInputHook = false;
Game.ProtoInput.GetRawInputDataHook = false;
Game.ProtoInput.MessageFilterHook = true;
Game.ProtoInput.GetCursorPosHook = false;
Game.ProtoInput.SetCursorPosHook = false;
Game.ProtoInput.GetKeyStateHook = false;
Game.ProtoInput.GetAsyncKeyStateHook = false;
Game.ProtoInput.GetKeyboardStateHook = false;
Game.ProtoInput.CursorVisibilityHook = false;
Game.ProtoInput.FocusHooks = true;
Game.ProtoInput.ClipCursorHook = true;
Game.ProtoInput.DrawFakeCursor = false;
Game.ProtoInput.SetWindowPosHook = true;
Game.ProtoInput.SetWindowStyleHook = true;

Game.ProtoInput.RawInputFilter = false;
Game.ProtoInput.MouseMoveFilter = false;
Game.ProtoInput.MouseActivateFilter = false;
Game.ProtoInput.WindowActivateFilter = false;
Game.ProtoInput.WindowActvateAppFilter = false;
Game.ProtoInput.MouseWheelFilter = false;
Game.ProtoInput.MouseButtonFilter = false;
Game.ProtoInput.KeyboardButtonFilter = false;

Game.ProtoInput.SendMouseWheelMessages = true;
Game.ProtoInput.SendMouseButtonMessages = true;
Game.ProtoInput.SendMouseMovementMessages = true;
Game.ProtoInput.SendKeyboardButtonMessages = true;
Game.ProtoInput.XinputHook = true;
Game.ProtoInput.UseOpenXinput = true;

Game.ProtoInput.OnInputLocked = function() {
  for (var i = 0; i < PlayerList.Count; i++) {
    var player = PlayerList[i];

    ProtoInput.StartFocusMessageLoop(player.ProtoInputInstanceHandle, 50, true, false, false, true, true);
    System.Threading.Thread.Sleep(500);
    ProtoInput.StopFocusMessageLoop(player.ProtoInputInstanceHandle);

    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetCursorPosHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.SetCursorPosHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetKeyStateHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetAsyncKeyStateHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetKeyboardStateHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.CursorVisibilityStateHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetRawInputDataHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.RegisterRawInputHookID);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.MessageFilterHookID);

    //Avoid the mouse move filter unless absolutely necessary as it can massively affect performance if the game gets primary input from mouse move messages
    //ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseMoveFilterID);

    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.RawInputFilterID);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseActivateFilterID);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.WindowActivateFilterID);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.WindowActivateAppFilterID);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseWheelFilterID);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseButtonFilterID);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.KeyboardButtonFilterID);
  }
};

Game.ProtoInput.OnInputUnlocked = function() {
  for (var i = 0; i < PlayerList.Count; i++) {
    var player = PlayerList[i];

    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetCursorPosHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.SetCursorPosHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetKeyStateHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetAsyncKeyStateHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetKeyboardStateHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.CursorVisibilityStateHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.GetRawInputDataHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.RegisterRawInputHookID);
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.MessageFilterHookID);

    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.RawInputFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseMoveFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseActivateFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.WindowActivateFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.WindowActivateAppFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseWheelFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseButtonFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.KeyboardButtonFilterID);
  }
};

Game.Play = function() {
  Context.CopyScriptFolder(Context.GetFolder(Nucleus.Folder.InstancedGameFolder));

  var steam = Context.GetFolder(Nucleus.Folder.InstancedGameFolder) + "\\steam_settings\\configs.user.ini";
  Context.ModifySaveFile(steam, steam, Nucleus.SaveType.INI, [
    new Nucleus.IniSaveInfo("user::general", "account_name", Context.Nickname),
    new Nucleus.IniSaveInfo("user::general", "account_steamid", Context.PlayerSteamID),
    new Nucleus.IniSaveInfo("user::general", "language", Context.SteamLang)
  ]);

  Context.Wait(2500);

  let hosting = false;
  if (Context.PlayerID == 0) {
    hosting = true;
  } else {
    var exePath = System.IO.Path.Combine(Context.GetFolder(Nucleus.Folder.InstancedGameFolder), "Fallout4.exe");
    var classHex = "FF 15 71 0A 81 01 48 85 C0 74 17";
    var noped = "FF 15 71 0A 81 01 31 C0 90 74 17";
    Context.PatchFileFindPattern(exePath, exePath, classHex, noped, true);
  }

  var mpmod = Context.GetFolder(Nucleus.Folder.InstancedGameFolder) + "\\Data\\F4SE\\Plugins\\F4Multiplayer.ini";
  var dict = [
    Context.FindLineNumberInTextFile(mpmod, "bHost =", Nucleus.SearchType.StartsWith) + "|bHost = " + hosting,
    Context.FindLineNumberInTextFile(mpmod, "sTransport =", Nucleus.SearchType.StartsWith) + "|sTransport = auto",
    Context.FindLineNumberInTextFile(mpmod, "bDirectJoin =", Nucleus.SearchType.StartsWith) + "|bDirectJoin = false",
    Context.FindLineNumberInTextFile(mpmod, "sPlayerName =", Nucleus.SearchType.StartsWith) + "|sPlayerName = character"
  ];
  Context.ReplaceLinesInTextFile(mpmod, dict);

  //fix for cursor on the pipboy similar to  https://www.nexusmods.com/fallout4/mods/110812 and https://www.nexusmods.com/fallout4/mods/105945, but just as ini edit. likely not as good.
  var pipboyTargetH = Context.Height;
  var pipboyTargetW = Math.round(Context.Height * (876 / 700));
  var pipboyTLX = 0;
  var pipboyTLY = Math.round(Context.Height * (95 / 700));
  var pipboyCW = Context.Width;
  var pipboyCH = Math.round(Context.Height * (510 / 700));
  var pipboyTLY_PA = Math.round(Context.Height * (160 / 700));
  var pipboyCH_PA = Math.round(Context.Height * (380 / 700));

  var savePath = Context.DocumentsPlayer + "My Games\\Fallout4\\Fallout4Prefs.ini";
  Context.ModifySaveFile(savePath, savePath, Nucleus.SaveType.INI, [
    new Nucleus.IniSaveInfo("Display", "iSize W", Context.Width),
    new Nucleus.IniSaveInfo("Display", "iSize H", Context.Height),
    new Nucleus.IniSaveInfo("Display", "bFull Screen", 0),
    new Nucleus.IniSaveInfo("Display", "bBorderless", 1),
    new Nucleus.IniSaveInfo("Display", "bMaximizeWindow", 0),
    new Nucleus.IniSaveInfo("Display", "bTopMostWindow", 1),
    new Nucleus.IniSaveInfo("Display", "uPipboyTargetWidth", pipboyTargetW),
    new Nucleus.IniSaveInfo("Display", "uPipboyTargetHeight", pipboyTargetH)
  ]);

  var savePath = Context.DocumentsPlayer + "My Games\\Fallout4\\Fallout4Custom.ini";
  Context.ModifySaveFile(savePath, savePath, Nucleus.SaveType.INI, [
    new Nucleus.IniSaveInfo("Display", "uPipboyTargetWidth", pipboyTargetW),
    new Nucleus.IniSaveInfo("Display", "uPipboyTargetHeight", pipboyTargetH),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintWidth", pipboyCW),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintHeight", pipboyCH),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintTLX", pipboyTLX),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintTLY", pipboyTLY),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintWidth_PowerArmor", pipboyCW),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintHeight_PowerArmor", pipboyCH_PA),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintTLX_PowerArmor", pipboyTLX),
    new Nucleus.IniSaveInfo("Pipboy", "uPipboyConstraintTLY_PowerArmor", pipboyTLY_PA)
  ]);
};