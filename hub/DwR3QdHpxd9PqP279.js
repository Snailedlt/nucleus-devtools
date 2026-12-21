Hub.Handler.Version = 1; // Released at https://hub.splitscreen.me/ on Tue Dec 22 2026 22:34:59 GMT+0000 (Coordinated Universal Time).
Hub.Handler.Id = "DwR3QdHpxd9PqP279";
Hub.Maintainer.Name = "birden";
Hub.Maintainer.Id = "rRycxSn253ZCjQy5C";

var answers1 = ["30", "60", "45", "55", "75", "90", "120"];
Game.AddOption("Select the FPS cap:", "", "fps", answers1);

Game.FileSymlinkExclusions = ["kyber_launch.bat", "d3d11.dll", "d3d11.ini"];
Game.FileSymlinkCopyInstead = [
  "7z.dll",
  "allow_lan_firewall.ps1",
  "amd_ags_x64.dll",
  "anadius64.dll",
  "anadius.cfg",
  "AnselSDK64.dll",
  "app.so",
  "audioplayers_windows_plugin.dll",
  "build-manifest.json",
  "chunkmanifest",
  "connectivity_plus_plugin.dll",
  "CryptBase.dll",
  "d3dcompiler_47.dll",
  "dartjni.dll",
  "data.yaml",
  "dbdata.dll",
  "EAWebKit.dll",
  "Engine.BuildInfo.dll",
  "file_selector_windows_plugin.dll",
  "flutter_inappwebview_windows_plugin.dll",
  "flutter_js_plugin.dll",
  "flutter_windows.dll",
  "GFSDK_Aftermath_Lib.x64.dll",
  "GFSDK_ShadowLib_DX11.win64.dll",
  "GFSDK_ShadowLib_DX12.win64.dll",
  "GFSDK_ShadowLib_Util.win64.dll",
  "hive_ce_zlib.dll",
  "icudtl.dat",
  "imgui.ini",
  "initfs_Win32",
  "irondash_engine_context_plugin.dll",
  "Kyber.dll",
  "kyber_cli.exe",
  "kyber_launcher.exe",
  "layout.toc",
  "libEGL.dll",
  "libGLESv2.dll",
  "libmpv-2.dll",
  "LICENSE",
  "media_kit_libs_windows_video_plugin.dll",
  "media_kit_video_plugin.dll",
  "protocol_handler_windows_plugin.dll",
  "quickjs_c_bridge.dll",
  "rhttp.dll",
  "rust_lib.dll",
  "screen_retriever_windows_plugin.dll",
  "super_native_extensions_native.dll",
  "super_native_extensions_plugin.dll",
  "UnRAR.dll",
  "url_launcher_windows_plugin.dll",
  "VanillaBundleAggregation.kb",
  "video_player_win_plugin.dll",
  "vk_swiftshader.dll",
  "vulkan-1.dll",
  "WebView2Loader.dll",
  "Win32Game.cfg",
  "window_manager_plugin.dll",
  "window_to_front_plugin.dll",
  "windows_taskbar_plugin.dll",
  "zlib.dll"
];
Game.DirSymlinkCopyInstead = ["Data\\flutter_assets"];
Game.DirSymlinkCopyInsteadIncludeSubFolders = true;
Game.DirExclusions = ["__Installer", "Support"];
Game.ExecutableContext = ["kyber_launcher.exe"];
Game.HandlerInterval = 500;
Game.SymlinkExe = false;
Game.SymlinkGame = true;
Game.SymlinkFolders = false;
Game.ExecutableName = "starwarsbattlefrontii.exe";
Game.LauncherExe = "kyber_launch.bat";
Game.LauncherExeIgnoreFileCheck = true;
Game.LauncherTitle = "";
Game.KillProcessesOnClose = ["kyber_launcher", "kyber_cli"];
Game.SteamID = "1237950";
Game.GUID = "Star Wars Battlefront II Kyber Outpost";
Game.GameName = "STAR WARS Battlefront II Kyber Outpost";
Game.MaxPlayers = 10;
Game.MaxPlayersOneMonitor = 10;
Game.Hook.ForceFocus = false;
Game.Hook.ForceFocusWindowName = "STAR WARS Battlefront II";
Game.Hook.DInputEnabled = false;
Game.Hook.XInputEnabled = false;
Game.Hook.XInputReroute = false;
Game.Hook.CustomDllEnabled = false;
Game.XInputPlusDll = [];
Game.Description =
  "Tutorial/Showcase: https://www.youtube.com/watch?v=On6zUHOXADA\n\nThis needs https://github.com/birdenly/Kyber-Outpost, please follow the 'How to play' section, the tutorial also helps.\n\nOn the launcher, do all the setup you need then selectt the starwars process, after doing so all others will automatically connect.\n\nIf you have a keyboard/mouse plauer, alt+tab to their screen so it works correctly.";
Game.PauseBetweenProcessGrab = 5;
Game.PauseBetweenStarts = 10;
Game.HideTaskbar = true;
Game.RefreshWindowAfterStart = true;
Game.ResetWindows = true;
Game.SetTopMostAtEnd = true;
Game.SupportsKeyboard = true;
// Game.SupportsMultipleKeyboardsAndMice = true;

Game.UseNucleusEnvironment = true;
Game.UserProfileConfigPath = "Documents\\STAR WARS Battlefront II\\settings";
Game.UserProfileSavePath = "AppData\\Roaming\\KyberOutpost";

Game.ProtoInput.InjectStartup = false;
Game.ProtoInput.InjectRuntime_RemoteLoadMethod = false;
Game.ProtoInput.InjectRuntime_EasyHookMethod = true;
Game.ProtoInput.InjectRuntime_EasyHookStealthMethod = false;

Game.ProtoInput.SetWindowPosHook = true;
Game.ProtoInput.SetWindowStyleHook = true;
Game.ProtoInput.AdjustWindowRectHook = true;
Game.ProtoInput.XinputHook = true;
Game.ProtoInput.UseOpenXinput = true;

Game.Play = function() {
  Context.CopyScriptFolder(Context.GetFolder(Nucleus.Folder.InstancedGameFolder));

  var FPS = Context.Options["fps"];

  var savePath = Context.GetFolder(Nucleus.Folder.InstancedGameFolder) + "\\NucleusGraphics.ini";
  Context.ModifySaveFile(savePath, savePath, Nucleus.SaveType.INI, [
    new Nucleus.IniSaveInfo("Window", "Width", Context.Width),
    new Nucleus.IniSaveInfo("Window", "Height", Context.Height),
    new Nucleus.IniSaveInfo("FrameRate", "FPSLimit", FPS),
    new Nucleus.IniSaveInfo("FrameRate", "BackgroundFPSLimit", FPS)
  ]);

  var bootCfg = Context.EnvironmentPlayer + Context.UserProfileConfigPath + "\\BootOptions";
  var dict = [
    Context.FindLineNumberInTextFile(bootCfg, "GstRender.EnableDx12", Nucleus.SearchType.StartsWith) + "|GstRender.EnableDx12 0",
    Context.FindLineNumberInTextFile(bootCfg, "GstRender.FullscreenEnabled", Nucleus.SearchType.StartsWith) + "|GstRender.FullscreenEnabled 2",
    Context.FindLineNumberInTextFile(bootCfg, "GstRender.FullscreenScreen", Nucleus.SearchType.StartsWith) + "|GstRender.FullscreenScreen 0",
    Context.FindLineNumberInTextFile(bootCfg, "GstRender.WindowBordersEnable", Nucleus.SearchType.StartsWith) + "|GstRender.WindowBordersEnable 0",
    Context.FindLineNumberInTextFile(bootCfg, "GstRender.ResolutionWidth", Nucleus.SearchType.StartsWith) + "|GstRender.ResolutionWidth " + Context.Width,
    Context.FindLineNumberInTextFile(bootCfg, "GstRender.ResolutionHeight", Nucleus.SearchType.StartsWith) + "|GstRender.ResolutionHeight " + Context.Height
  ];
  Context.ReplaceLinesInTextFile(bootCfg, dict);

  var profileCfg = Context.EnvironmentPlayer + Context.UserProfileConfigPath + "\\ProfileOptions_profile";
  var dict = [
    Context.FindLineNumberInTextFile(profileCfg, "GstRender.FullscreenEnabled", Nucleus.SearchType.StartsWith) + "|GstRender.FullscreenEnabled 0",
    Context.FindLineNumberInTextFile(profileCfg, "GstRender.FullscreenMode", Nucleus.SearchType.StartsWith) + "|GstRender.FullscreenMode 2",
    Context.FindLineNumberInTextFile(profileCfg, "GstRender.FullscreenScreen", Nucleus.SearchType.StartsWith) + "|GstRender.FullscreenScreen 0",
    Context.FindLineNumberInTextFile(profileCfg, "GstRender.WindowBordersEnable", Nucleus.SearchType.StartsWith) + "|GstRender.WindowBordersEnable 0",
    Context.FindLineNumberInTextFile(profileCfg, "GstRender.ResolutionWidth", Nucleus.SearchType.StartsWith) + "|GstRender.ResolutionWidth " + Context.Width,
    Context.FindLineNumberInTextFile(profileCfg, "GstRender.ResolutionHeight", Nucleus.SearchType.StartsWith) + "|GstRender.ResolutionHeight " + Context.Height
  ];
  Context.ReplaceLinesInTextFile(profileCfg, dict);

  let instFolder = Context.GetFolder(Nucleus.Folder.InstancedGameFolder);
  let batPath = Context.GetFolder(Nucleus.Folder.InstancedGameFolder) + "\\kyber_launch.bat";
  let lines;
  if (Context.PlayerID == 0) {
    lines = ["@echo off", 'cd /d "' + instFolder + '"', 'start "" "' + instFolder + '\\kyber_launcher.exe" --disable-gpu --name "' + Context.Nickname + '"'];
    Game.PauseBetweenProcessGrab = 5;
    Game.ForceProcessPick = true;
  } else {
    let modsFolder = Context.EnvironmentRoot + PlayerList[0].Nickname + "\\AppData\\Roaming\\KyberOutpost\\Mods";
    lines = [
      "@echo off",
      'cd /d "' + instFolder + '"',
      'start "Kyber CLI" "' + instFolder + '\\cli\\kyber_cli.exe" start_game --connect-ip 127.0.0.1 --name "' + Context.Nickname + '" --mods-dir "' + modsFolder + '"'
    ];
    Game.PauseBetweenProcessGrab = 35;
    Game.ForceProcessPick = false;
  }
  Context.WriteTextFile(batPath, lines);
};