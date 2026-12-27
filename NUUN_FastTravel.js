/*:-----------------------------------------------------------------------------------
 * NUUN_FastTravel.js
 * 
 * Copyright (C) 2024 NUUN
 * -------------------------------------------------------------------------------------
 */
/*:
 * @target MZ
 * @plugindesc Fast Travel (Free Version)
 * @author NUUN
 * @version 1.2.1
 * 
 * @help
 * Implements a fast travel system.
 * 
 * Fast Travel Map Setup
 * Enter <FastTravelMap:[id]> in the Note field of the map settings.
 * 
 * Fast Travel Settings
 * Specify the event ID or event name of an event placed on the map.
 * If "Trigger Event After Selection" is enabled, the event specified by the event ID or event name will be executed.
 * If disabled, specify the destination map ID and coordinates.
 * 
 * Transferring to a Fast Travel Map
 * Use the Transfer Player event command or the plugin command to transfer to a fast travel map.
 * Canceling is only available when the fast travel map is opened using the plugin command.
 * 
 * 
 * Map Notetags
 * <FastTravelMap:[id]>
 * A map with this notetag is treated as a fast travel map.
 * [id]: List number of the fast travel settings.
 * 
 * Script
 * $gameMap.openFastTravel([id], [x], [y]);
 * [id]: Destination map ID.
 * [x]: Destination X coordinate.
 * [y]: Destination Y coordinate.
 * 
 *  
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, the official forum, or authorized retailers.
 * 
 * Log
 * 12/28/2026 Ver.1.2.1
 * Added the ability to fix the character sprite's position.
 * 12/27/2026 Ver.1.2.0
 * Changed the plugin to work without NUUN_Base.
 * Added the ability to specify fast travel settings by identifier name.
 * Fixed an issue where the Hide Unregistered Locations setting was applied in reverse.
 * Fixed an issue where the initial cursor position was not always set to the nearest destination.
 * Fixed an issue where hiding destinations caused the initial cursor position to be incorrect.
 * Fixed an issue where unavailable destinations could be selected as the initial cursor position.
 * Fixed an error that occurred when destination settings were missing or an out-of-range cursor index was specified.
 * Fixed an issue where common events were not executed correctly when Trigger Event After Selection was disabled.
 * Fixed an issue where the help window and sub window were not updated when the destination event did not exist.
 * Fixed an issue where map scrolling continued when an unavailable destination was selected.
 * Fixed an issue where the original character sprite was not restored correctly after traveling between fast travel maps.
 * Fixed an issue where the fast travel window closed even when the destination event could not be triggered.
 * 5/17/2025 Ver.1.1.1
 * If "NUUN_MenuParamListBase" is not installed, an error will occur, so it is a separate plugin.
 * 4/13/2025 Ver.1.1.0
 * Implemented subwindows.(Separate plugin)
 * 3/1/2025 Ver.1.0.4
 * Supports annotation location. (Versions before 1.8 used the old method.)
 * 9/22/2024 Ver.1.0.3
 * Fixed scrolling behavior of initial cursor position.
 * 9/21/2024 Ver.1.0.2
 * Fixed an issue where the help window and fast travel window would not become transparent.
 * Fixed the initial cursor index to be the index of the closest event from the destination coordinates.
 * Added a function to set the initial cursor index to a specified index.
 * 8/18/2024 Ver.1.0.1
 * Added the ability to specify the direction of the destination.
 * Fixed to prevent scrolling to places that cannot be selected.
 * Added back button (only when executed from plugin command).
 * 8/17/2024 Ver.1.0.0
 * First edition.
 * 
 * 
 * @command FastTravelOpen
 * @desc Opens the fast travel screen.
 * @text Open Fast Travel
 * 
 * @arg MapId
 * @text Map ID
 * @type number
 * @default 0
 * @desc Specifies the map ID.
 * 
 * @arg MapX
 * @text Destination X Coordinate
 * @type number
 * @default 0
 * @desc Specifies the X coordinate of the destination.
 * 
 * @arg MapY
 * @text Destination Y Coordinate
 * @type number
 * @default 0
 * @desc Specifies the Y coordinate of the destination.
 * 
 * 
 * @command FastTravelSelectIndex
 * @desc Specifies the initial cursor index for fast travel. The index is reset after transferring.
 * @text Fast Travel Initial Cursor Index
 * 
 * @arg FastTravelListId
 * @text Cursor Index
 * @type number
 * @default -1
 * @min -1
 * @desc Specifies the cursor index.
 * 
 * 
 * @param FastTravelSetting
 * @desc Configures the fast travel settings.
 * @text Fast Travel Settings
 * @type struct<fastTravelSetting>[]
 * @default 
 * 
 * @param TransferEventTrigger
 * @text Trigger Event After Selection
 * @desc Triggers the specified event after selecting a destination.
 * @type boolean
 * @default true
 * 
 * @param NoDisplayUnregisteredLocation
 * @text Hide Unregistered Locations
 * @desc Hides destinations that do not meet the conditions. If false, they are displayed but cannot be selected.
 * @type boolean
 * @default false
 * 
 * @param MapUnknownData
 * @desc Text for unregistered locations. A single "?" masks each character of the name.
 * @text Text for Unmet Conditions
 * @type string
 * @default ?
 * 
 * @param ScrollSpeed
 * @desc Specifies the scroll speed.
 * @text Scroll Speed
 * @type number
 * @default 20
 * 
 * @param CharacterSetting
 * @text Character Sprite Settings
 * @default ------------------------------
 * 
 * @param FastTravelCharacterName
 * @text Character Sprite Image
 * @desc Specifies the character sprite used during fast travel.
 * @type file
 * @dir img/characters/
 * @default 
 * @parent CharacterSetting
 * 
 * @param FastTravelCharacterIndex
 * @text Character Sprite Index
 * @desc Specifies the character sprite index used during fast travel.
 * @type number
 * @default 0
 * @parent CharacterSetting
 * 
 * @param FixedCharacter
 * @text Fixed Character Sprite
 * @desc Fixes the character sprite's position. If false, the character sprite follows the selected destination.
 * @type boolean
 * @default false
 * @parent CharacterSetting
 * 
 * @param HelpWindowSetting
 * @text Help Window Settings
 * @default ------------------------------
 * 
 * @param HelpWindowX
 * @text Help Window X Coordinate
 * @desc Specifies the X coordinate of the help window.
 * @type number
 * @default 0
 * @min -9999
 * @parent HelpWindowSetting
 * 
 * @param HelpWindowY
 * @desc Specifies the Y coordinate of the help window.
 * @text Help Window Y Coordinate
 * @type number
 * @default 0
 * @min -9999
 * @parent HelpWindowSetting
 * 
 * @param HelpWindowWidth
 * @desc Specifies the width of the help window.
 * @text Help Window Width
 * @type number
 * @default 0
 * @min 0
 * @parent HelpWindowSetting
 * 
 * @param HelpWindowVisible
 * @text Opaque Help Window
 * @desc Makes the help window opaque.
 * @type boolean
 * @default true
 * @parent HelpWindowSetting
 * 
 * @param FastTravelWindowSetting
 * @text Fast Travel Window Settings
 * @default ------------------------------
 * 
 * @param FastTravelWindowX
 * @text Fast Travel Window X Coordinate
 * @desc Specifies the X coordinate of the fast travel window.
 * @type number
 * @default 0
 * @min -9999
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowY
 * @desc Specifies the Y coordinate of the fast travel window.
 * @text Fast Travel Window Y Coordinate
 * @type number
 * @default 68
 * @min -9999
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowWidth
 * @desc Specifies the width of the fast travel window.
 * @text Fast Travel Window Width
 * @type number
 * @default 240
 * @min 0
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowRows
 * @desc Specifies the number of rows in the fast travel window.
 * @text Fast Travel Window Rows
 * @type number
 * @default 10
 * @min 1
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowVisible
 * @text Opaque Fast Travel Window
 * @desc Makes the fast travel window opaque.
 * @type boolean
 * @default true
 * @parent FastTravelWindowSetting
 * 
 * @param ButtonSetting
 * @text Button Settings
 * @default ------------------------------
 * 
 * @param ButtonAbsoluteCoordinates
 * @text Button Absolute Coordinates
 * @desc Uses absolute coordinates for the button.
 * @type boolean
 * @default false
 * @parent ButtonSetting
 * 
 * @param ButtonX
 * @text Cancel Button X Coordinate
 * @desc Specifies the X coordinate of the cancel button.
 * @type number
 * @default 0
 * @min -9999
 * @parent ButtonSetting
 * 
 * @param ButtonY
 * @desc Specifies the Y coordinate of the cancel button.
 * @text Cancel Button Y Coordinate
 * @type number
 * @default 0
 * @min -9999
 * @parent ButtonSetting
 * 
 */
/*~struct~fastTravelSetting:
 * 
 * @param Name
 * @desc Specifies the identifier name.
 * @text Identifier Name
 * @type string
 * @default 
 * 
 * @param FastTravelList
 * @desc Configures the fast travel destinations.
 * @text Destination Settings
 * @type struct<fastTravelList>[]
 * @default
 * 
 */
/*~struct~fastTravelList:
 * 
 * @param FastTravelName
 * @desc Specifies the display name of the destination map.
 * @text Map Display Name
 * @type string
 * @default 
 * 
 * @param IconIndex
 * @desc Specifies the icon index.
 * @text Icon
 * @type icon
 * @default 0
 * 
 * @param EventId
 * @desc Specifies the event ID or event name.
 * @text Event ID
 * @type string
 * @default 
 * 
 * @param FastTravelText
 * @desc Text displayed when selected. (Control characters supported)
 * @text Selection Text
 * @type string
 * @default 
 * 
 * @param Destination
 * @desc Configures the destination.
 * @text Destination Settings
 * @type struct<DestinationSetting>
 * @default 
 * 
 * @param CommonEvent
 * @desc Common event executed when traveling.
 * @text Common Event
 * @type common_event
 * @default 0
 * 
 * @param FastTravelCondSetting
 * @text Fast Travel Condition Settings
 * @default ------------------------------
 * 
 * @param EnableSwitchId
 * @desc Switch ID required to select the destination. If 0, the destination is always selectable.
 * @text Enable Switch ID
 * @type switch
 * @default 0
 * @parent FastTravelCondSetting
 * 
 * @param FastTravelSubWindowSetting
 * @text Fast Travel Sub Window Settings (Requires NUUN_FastTravel_SubWindow)
 * @default ------------------------------
 * 
 * @param SubText
 * @desc Text displayed as Sub Text in the fast travel sub item settings. (Control characters supported)
 * @text Sub Text Settings
 * @type multiline_string
 * @default
 * @parent FastTravelSubWindowSetting
 * 
 * @param SubImgSetting
 * @desc Specifies the images displayed in the sub window.
 * @text Sub Window Image Settings
 * @type struct<SubImg>[]
 * @default []
 * @parent FastTravelSubWindowSetting
 * 
 */
/*~struct~SubImg:
 * 
 * @param SubImage
 * @desc Specifies the image displayed in the sub window.
 * @text Sub Window Image
 * @type file
 * @dir img/
 * @default
 * 
 * @param SubImageX
 * @desc Specifies the X coordinate of the image.
 * @text Image X Coordinate
 * @type number
 * @default 0
 * 
 * @param SubImageY
 * @desc Specifies the Y coordinate of the image.
 * @text Image Y Coordinate
 * @type number
 * @default 0
 * 
 * @param SubImageHeight
 * @desc Display height of the image. 0 disables downscaling.
 * @text Image Display Height
 * @type number
 * @default 0
 * 
 */
/*~struct~DestinationSetting:
 * 
 * @param DestinationMapLocation
 * @desc Specifies the destination map. (Editor v1.9.0 or later)
 * @text Destination Map
 * @type location
 * @default 
 * 
 * @param DestinationMapId
 * @desc Specifies the destination map ID.
 * @text Destination Map ID
 * @type number
 * @default 0
 * 
 * @param DestinationMapX
 * @desc Specifies the X coordinate on the destination map.
 * @text Destination Map X Coordinate
 * @type number
 * @default 0
 * 
 * @param DestinationMapY
 * @desc Specifies the Y coordinate on the destination map.
 * @text Destination Map Y Coordinate
 * @type number
 * @default 0
 * 
 * @param Direction
 * @desc Specifies the character's facing direction.
 * @text Direction
 * @type select
 * @option Retain
 * @value 0
 * @option Down
 * @value 2
 * @option Left
 * @value 4
 * @option Right
 * @value 6
 * @option Up
 * @value 8
 * @default 0
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc ファストトラベル(無料版)
 * @author NUUN
 * @version 1.2.0
 * 
 * @help
 * ファストトラベルを実装します。
 * 
 * ファストトラベル用のマップの設定
 * マップの設定のメモ欄に<FastTravelMap:[id]>を記入します。
 * 
 * ファストトラベルの設定
 * イベントIDにマップで設定したイベントIDを記入します。(IDまたはイベント名)
 * 選択後イベント起動をONにしている場合は、イベントIDで指定したイベントが実行されます。
 * OFFにしている場合は移動先マップID、座標を指定します。
 * 
 * ファストトラベル用マップへの移動
 * イベントコマンドの場所移動、またはプラグインパラメータでファストトラベル用マップに移動します。
 * キャンセルはプラグインパラメータから実行のみ有効になります。
 * 
 * 
 * マップのメモ欄
 * <FastTravelMap:[id]> このタグが付けられたマップはファストトラベルマップとなります。
 * [id]:ファストトラベル設定のリスト番号
 * 
 * スクリプト
 * $gameMap.openFastTravel([id], [x], [y]);
 * [id]:移動先マップID
 * [x]:移動先X座標
 * [y]:移動先Y座標
 * 
 *  
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、公式フォーラム、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 
 * 更新履歴
 * 2026/12/28 Ver.1.2.1
 * キャラチップの位置を固定できる機能を追加。
 * 2026/12/27 Ver.1.2.0
 * NUUN_Baseなしで実行できるように仕様を変更。
 * ファストトラベル設定を識別名で指定できる機能を追加。
 * 未登録場所非表示の設定が逆に適用されていた問題を修正。
 * 初期カーソル位置が最も近い移動先に設定されない場合がある問題を修正。
 * 移動先の非表示設定により、初期カーソル位置がずれてしまう問題を修正。
 * 選択不可の移動先が初期カーソル位置の対象になる問題を修正。
 * 移動先の設定が存在しない場合や、範囲外のカーソルインデックスを指定した場合にエラーが発生する問題を修正。
 * 選択後イベント起動が無効の場合に、コモンイベントが正常に実行されない問題を修正。
 * 移動先のイベントが存在しない場合に、ヘルプウィンドウ及びサブウィンドウの表示が更新されない問題を修正。
 * 選択不可の移動先を選択した際に、マップスクロールが継続してしまう問題を修正。
 * ファストトラベル用マップ間を移動した際に、元のキャラチップ画像が正しく復元されない問題を修正。
 * 移動先のイベントが起動できない場合でも、ファストトラベルウィンドウが閉じてしまう問題を修正。
 * 2025/5/17 Ver.1.1.1
 * NUUN_MenuParamListBaseを導入しないとエラーが出るため別プラグイン化
 * 2025/4/13 Ver.1.1.0
 * サブウィンドウを実装。(別プラグイン化)
 * 2025/3/1 Ver.1.0.4
 * アノテーションlocationに対応。(1.8以前のバージョンは従来の方式)
 * 2024/9/22 Ver.1.0.3
 * カーソルの初期位置のスクロールの挙動を修正。
 * 2024/9/21 Ver.1.0.2
 * ヘルプウィンドウ、ファストトラベルウィンドウのウィンドウが透明化しない問題を修正。
 * カーソルの初期インデックスを移動先の座標から一番近いイベントのインデックスになるように修正。
 * カーソルの初期インデックスを指定のインデックスにする機能を追加。
 * 2024/8/18 Ver.1.0.1
 * 移動先の向きを指定できる機能を追加。
 * 選択できない場所にスクロールしないように修正。
 * 戻るボタンを追加。(プラグインコマンドから実行時のみ)
 * 2024/8/17 Ver.1.0.0
 * 初版
 * 
 * 
 * @command FastTravelOpen
 * @desc ファストトラベルを開きます。
 * @text ファストトラベル開く
 * 
 * @arg MapId
 * @text マップID
 * @type number
 * @default 0
 * @desc マップIDを指定します。
 * 
 * @arg MapX
 * @text 移動先X座標
 * @type number
 * @default 0
 * @desc 移動先のX座標を指定します。
 * 
 * @arg MapY
 * @text 移動先Y座標
 * @type number
 * @default 0
 * @desc 移動先のY座標を指定します。
 * 
 * 
 * @command FastTravelSelectIndex
 * @desc ファストラベルの初期カーソルインデックスを指定します。移動後に初期化されます。
 * @text ファストラベル初期カーソルインデックス
 * 
 * @arg FastTravelListId
 * @text カーソルインデックス
 * @type number
 * @default -1
 * @min -1
 * @desc カーソルインデックスを記入します。
 * 
 * 
 * @param FastTravelSetting
 * @desc ファストトラベルの設定をします。
 * @text ファストトラベル設定
 * @type struct<fastTravelSetting>[]
 * @default 
 * 
 * @param TransferEventTrigger
 * @text 選択後イベント起動
 * @desc 移動先マップ選択後に対象のイベントを起動します。
 * @type boolean
 * @default true
 * 
 * @param NoDisplayUnregisteredLocation
 * @text 未登録場所非表示
 * @desc 条件を満たさない移動先を非表示にします。falseの場合は選択不可の状態で表示されます。
 * @type boolean
 * @default false
 * 
 * @param MapUnknownData
 * @desc 未登録の文字列です。？1文字だけ入れると名前の文字数に応じて？に置き換えられます。
 * @text 条件不一致時文字列
 * @type string
 * @default ？
 * 
 * @param ScrollSpeed
 * @desc スクロールスピードを設定します。
 * @text スクロールスピード
 * @type number
 * @default 20
 * 
 * @param CharacterSetting
 * @text キャラクターチップ設定
 * @default ------------------------------
 * 
 * @param FastTravelCharacterName
 * @text キャラチップ画像
 * @desc ファストラベル中のキャラチップの画像。
 * @type file
 * @dir img/characters/
 * @default 
 * @parent CharacterSetting
 * 
 * @param FastTravelCharacterIndex
 * @text キャラチップインデックスID
 * @desc ファストラベル中のキャラチップのインデックスID。
 * @type number
 * @default 0
 * @parent CharacterSetting
 * 
 * @param FixedCharacter
 * @text キャラチップ固定
 * @desc キャラチップの位置を固定します。falseの場合は選択中の移動先に追従します。
 * @type boolean
 * @default false
 * @parent CharacterSetting
 * 
 * @param HelpWindowSetting
 * @text ヘルプウィンドウ設定
 * @default ------------------------------
 * 
 * @param HelpWindowX
 * @text ヘルプウィンドウX座標
 * @desc ヘルプウィンドウのX座標
 * @type number
 * @default 0
 * @min -9999
 * @parent HelpWindowSetting
 * 
 * @param HelpWindowY
 * @desc ヘルプウィンドウのY座標
 * @text ヘルプウィンドウY座標
 * @type number
 * @default 0
 * @min -9999
 * @parent HelpWindowSetting
 * 
 * @param HelpWindowWidth
 * @desc ヘルプウィンドウの横幅。
 * @text ヘルプウィンドウ横幅
 * @type number
 * @default 0
 * @min 0
 * @parent HelpWindowSetting
 * 
 * @param HelpWindowVisible
 * @text ヘルプウィンドウ不透明化
 * @desc ヘルプウィンドウを不透明化する。
 * @type boolean
 * @default true
 * @parent HelpWindowSetting
 * 
 * @param FastTravelWindowSetting
 * @text ファストトラベルウィンドウ設定
 * @default ------------------------------
 * 
 * @param FastTravelWindowX
 * @text ファストトラベルウィンドウX座標
 * @desc ファストトラベルウィンドウのX座標
 * @type number
 * @default 0
 * @min -9999
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowY
 * @desc ファストトラベルウィンドウのY座標
 * @text ファストトラベルウィンドウY座標
 * @type number
 * @default 68
 * @min -9999
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowWidth
 * @desc ファストトラベルウィンドウの横幅。
 * @text ファストトラベルウィンドウ横幅
 * @type number
 * @default 240
 * @min 0
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowRows
 * @desc ファストトラベルウィンドウの行数。
 * @text ファストトラベルウィンドウ行数
 * @type number
 * @default 10
 * @min 1
 * @parent FastTravelWindowSetting
 * 
 * @param FastTravelWindowVisible
 * @text ファストトラベルウィンドウ不透明化
 * @desc ファストトラベルウィンドウを不透明化する。
 * @type boolean
 * @default true
 * @parent FastTravelWindowSetting
 * 
 * @param ButtonSetting
 * @text ボタン設定
 * @default ------------------------------
 * 
 * @param ButtonAbsoluteCoordinates
 * @text ボタン絶対座標
 * @desc ボタンの座標を絶対座標にします。
 * @type boolean
 * @default false
 * @parent ButtonSetting
 * 
 * @param ButtonX
 * @text キャンセルボタンX座標
 * @desc キャンセルボタンのX座標
 * @type number
 * @default 0
 * @min -9999
 * 
 * @parent ButtonSetting
 * 
 * @param ButtonY
 * @desc キャンセルボタンのY座標
 * @text キャンセルボタンY座標
 * @type number
 * @default 0
 * @min -9999
 * @parent ButtonSetting
 * 
 */
/*~struct~fastTravelSetting:ja
 * 
 * @param Name
 * @desc 識別名。
 * @text 識別名
 * @type string
 * @default 
 * 
 * @param FastTravelList
 * @desc 移動先の設定をします。
 * @text 移動先設定
 * @type struct<fastTravelList>[]
 * @default 
 * 
 */
/*~struct~fastTravelList:ja
 * 
 * @param FastTravelName
 * @desc 移動先マップの表示名を設定します。
 * @text マップ表示名
 * @type string
 * @default
 * 
 * @param IconIndex
 * @desc アイコンインデックス。
 * @text アイコン
 * @type icon
 * @default 0
 * 
 * @param EventId
 * @desc イベントIDまたはイベント名。
 * @text イベントID
 * @type string
 * @default 
 * 
 * @param FastTravelText
 * @desc 選択時に表示させるテキスト。(制御文字使用可能)
 * @text 選択時テキスト
 * @type string
 * @default 
 * 
 * @param Destination
 * @desc 移動先設定。
 * @text 移動先設定
 * @type struct<DestinationSetting>
 * @default 
 * 
 * @param CommonEvent
 * @desc 移動時に実行するコモンイベント。
 * @text コモンイベント
 * @type common_event
 * @default 0
 * 
 * @param FastTravelCondSetting
 * @text ファストトラベル条件設定
 * @default ------------------------------
 * 
 * @param EnableSwitchId
 * @desc 移動先を選択可能にするスイッチIDを指定します。0の場合は常に選択可能になります。
 * @text 有効化スイッチID
 * @type switch
 * @default 0
 * @parent FastTravelCondSetting
 * 
 * @param FastTravelSubWindowSetting
 * @text ファストトラベルサブウィンドウ設定(要NUUN_FastTravel_SubWindow)
 * @default ------------------------------
 * 
 * @param SubText
 * @desc ファストトラベルサブ項目設定でサブテキストに表示させるテキストを設定します。(制御文字使用可能)
 * @text サブテキスト設定
 * @type multiline_string
 * @default
 * @parent FastTravelSubWindowSetting
 * 
 * @param SubImgSetting
 * @desc サブウィンドウに表示する画像を設定します。
 * @text サブウィンドウ画像設定
 * @type struct<SubImg>[]
 * @default []
 * @parent FastTravelSubWindowSetting
 * 
 */
/*~struct~SubImg:ja
 * 
 * @param SubImage
 * @desc サブウィンドウに表示する画像を指定します。
 * @text サブウィンドウ画像
 * @type file
 * @dir img/
 * @default
 * 
 * @param SubImageX
 * @desc 画像のX座標を指定します。
 * @text 画像X座標
 * @type number
 * @default 0
 * 
 * @param SubImageY
 * @desc 画像のY座標を指定します。
 * @text 画像Y座標
 * @type number
 * @default 0
 * 
 * @param SubImageHeight
 * @desc 画像の表示高さ。0で縮小無し
 * @text 画像表示高さ
 * @type number
 * @default 0
 * 
 */
/*~struct~DestinationSetting:ja
 * 
 * @param DestinationMapLocation
 * @desc 移動先マップを指定します。(エディタ1.9.0以降)
 * @text 移動先マップ
 * @type location
 * @default 
 * 
 * @param DestinationMapId
 * @desc 移動先マップIDを指定します。
 * @text 移動先マップID
 * @type number
 * @default 0
 * 
 * @param DestinationMapX
 * @desc 移動先マップのX座標を指定します。
 * @text 移動先マップX座標
 * @type number
 * @default 0
 * 
 * @param DestinationMapY
 * @desc 移動先マップのY座標を指定します。
 * @text 移動先マップY座標
 * @type number
 * @default 0
 * 
 * @param Direction
 * @desc キャラクターの向き。
 * @text 向き
 * @type select
 * @option そのまま
 * @value 0
 * @option 下
 * @value 2
 * @option 左
 * @value 4
 * @option 右
 * @value 6
 * @option 上
 * @value 8
 * @default 0
 * 
 */

var Imported = Imported || {};
Imported.NUUN_FastTravel = true;

(() => {
    class Nuun_PluginParams_FastTravel {
        static getPluginParams(text) {//document.currentScript
            try {
                const name = String(Utils.extractFileName(text.src).split('.').shift());
                const params = PluginManager.parameters(name);
                if (params) {
                    const pluginParam = new Nuun_PluginParamData(params);
                    pluginParam.setPluginName(name);
                    return pluginParam.getParameters();
                }
                return {pluginName: name};
            } catch (error) {
                const log = ($gameSystem.isJapanese() ? "コアスクリプトをVer.1.3.2以降に更新してください。" : "Please update the core script to version 1.3.2 or later.");
                throw ["ParameterError", log];
            }
        }
    };

    window.Nuun_PluginParams_FastTravel = Nuun_PluginParams_FastTravel;

    class Nuun_PluginParamData {
        constructor(text) {
            this._parameters = JSON.parse(JSON.stringify(text, this._convertParams)) || {};
        }

        _convertParams(key, code) {
            try {
                return JSON.parse(code);
            } catch (e) {
                if (isNaN(code)) {
                    if (!code) {
                        return null;
                    }
                    try {
                        if (code.indexOf("'") === 0 || code.indexOf('"') === 0) {
                            return eval(code);//'または"を外す。
                        }
                        return !!code ? String(code) : null;
                    } catch (e) {
                        if (typeof {} === "object") {
                            return code;
                        }
                        return !!code ? String(code) : null;
                    }
                } else {
                    return String(code);
                }
            }
        }

        getParameters() {
            return this._parameters;
        }

        setPluginName(name) {
            this._parameters.pluginName = name;
        }


        getMetaTag(object, code) {
            const data = object.meta[code];
            let list = [];
            if (data !== undefined) {
                try {
                    list = data.split(',');
                } catch (error) {
                    return this.getTextCodeMeta(data);
                }
                return list.map(a => this.getTextCodeMeta(a));
            } else {
                return undefined;
            }
        }

        getTextCodeMeta(text) {
            if (isNaN(text)) {
                return text;
            } else {
                return Number(text);
            }
        }
    };

    const params = Nuun_PluginParams_FastTravel.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunFastTravelManager() {
        throw new Error("This is a static class");
    }

    window.NuunFastTravelManager = NuunFastTravelManager;

    NuunFastTravelManager.structureData = function(params){
        return JSON.parse(JSON.stringify(params, function(key, value) {
            try {
                return JSON.parse(value);
            } catch (e) {
                return NuunFastTravelManager.getEvalCode(value);
            }
        }));
    };

    NuunFastTravelManager.getEvalCode = function(code) {
        if (isNaN(code)) {
            if (!code) {
                return null;
            }
            return this.stringCode(code);
        } else {
            return String(code);
        }
    };

    NuunFastTravelManager.stringCode = function(code){
        try {
            if (code.indexOf("'") === 0 || code.indexOf('"') === 0) {
                return eval(code);//'または"を外す。
            }
            return !!code ? String(code) : null;
        } catch (e) {
            return code;
        }
    };
    
    NuunFastTravelManager.getMetaCode = function(object, method) {
        const meta = object.meta[method];
        if (!meta) return null;
        if (meta === true) {
            return null;
        }
        if (meta.indexOf('[') >= 0) {
            const log = ($gameSystem.isJapanese() ? "パラメータに[]が含まれています。[]を外して記入して下さい。" : "The parameter contains []. Please remove the [] and enter it.");
            throw ["ParameterError", log];
        }
        return meta;
    };

    NuunFastTravelManager.LoadPictures = function(filename) {
        return ImageManager.loadBitmap("img/", filename);
    };

    NuunFastTravelManager.getColorCode = function(color) {
        if (typeof(color) === "string" && color.indexOf('#') === 0) {
            return color;
        }
        return ColorManager.textColor(color);
    };

    NuunFastTravelManager.numPercentage = function(num, digits, mode) {
        if (isNaN(num)) { return num }
        return (mode ? Math.round(num * Math.pow(10, digits + 2)) : Math.floor(num * Math.pow(10, digits + 2))) / Math.pow(10, digits + 2);
    };

    NuunFastTravelManager.fastTravelParams = function(code) {
        switch (code) {
            case 0:
                return params.FastTravelSetting || [];
            case 1:
                return params.TransferEventTrigger;
            case 2:
                return params.NoDisplayUnregisteredLocation;
            case 3:
                return params.MapUnknownData || ($gameSystem.isJapanese() ? "？" : "?");
            case 4:
                return params.ScrollSpeed;
            case 5:
                return params.FastTravelCharacterName;
            case 6:
                return params.FastTravelCharacterIndex;
            case 10:
                return params.HelpWindowX;
            case 11:
                return params.HelpWindowY;
            case 12:
                return params.HelpWindowWidth;
            case 14:
                return params.HelpWindowVisible;
            case 15:
                return params.FastTravelWindowX;
            case 16:
                return params.FastTravelWindowY;
            case 17:
                return params.FastTravelWindowWidth;
            case 18:
                return params.FastTravelWindowRows;
            case 19:
                return params.FastTravelWindowVisible;
            case 20:
                return params.ButtonAbsoluteCoordinates;
            case 21:
                return params.ButtonX;
            case 22:
                return params.ButtonY;
            case 26:
                return params.FixedCharacter;
        }
    };

    NuunFastTravelManager.getFastTravelData = function() {
        return this.fastTravelData;
    };

    NuunFastTravelManager.getFastTravelId = function(id) {
        if (isNaN(id)) {
            return this.fastTravelParams(0).findIndex(data => data.Name === id);
        } else {
            return Number(id) - 1;
        }
    };

    NuunFastTravelManager.getFastTravelSetting = function() {
        return this.fastTravelParams(0);
    };

    NuunFastTravelManager.isShowDisplayUnregisteredLocation = function() {
        return !this.fastTravelParams(2);
    };

    NuunFastTravelManager.getTagCode = function(map, data) {
        if (!data) {
            return null;
        } else if (isNaN(data)) {
            return map.events().find(event => !!event && data === event.event().name);
        } else {
            return map.event(data);
        }
    };

    NuunFastTravelManager.unknownDataLength = function(name) {
        const text = this.fastTravelParams(3);
        if (text === '？' || text === '?') {
            return text.repeat((name || "").length);
        } else {
            return text;
        }
    };

    NuunFastTravelManager.openFastTravel = function(args) {
        const mapId = Number(args.MapId);
        const x = Number(args.MapX);
        const y = Number(args.MapY);
        $gameMap.openFastTravel(mapId, x, y);
    };

    NuunFastTravelManager.isEnabled = function(data) {
        return data.EnableSwitchId > 0 ? $gameSwitches.value(data.EnableSwitchId) : true;
    };

    NuunFastTravelManager.isFixedCharacter = function() {
        return this.fastTravelParams(26);
    };

    NuunFastTravelManager.fastTravelListFilter = function(id) {
        const data = this.getFastTravelSetting()[id];
        const list = data?.FastTravelList || [];
        return list.filter(data => {
            return this.isShowDisplayUnregisteredLocation() ? true : this.isEnabled(data);
        });
    };


    PluginManager.registerCommand(pluginName, 'FastTravelOpen', args => {
        $gameTemp.fastTravelId = Number(args.Id) || 0;
        NuunFastTravelManager.openFastTravel(args);
    });

    PluginManager.registerCommand(pluginName, 'FastTravelSelectIndex', args => {
        NuunFastTravelManager.fastTravelData.setIndex(Number(args.FastTravelListId) || 0);
    });


    class FastTravelData {
        constructor() {
            this.index = -1;
            this.mapId = 0;
            this.direction = 0;
            this.mapX = 0;
            this.mapY = 0;
            this.characterName = null;
            this.characterIndex = 0;
        }

        setup() {
            const id = NuunFastTravelManager.getFastTravelId(NuunFastTravelManager.getMetaCode($dataMap, "FastTravelMap"));
            this.setFastTravelSelect(id);
        }

        setFastTravelMapData() {
            this.mapId = $gameMap.mapId();
            this.direction = $gamePlayer.direction();
            this.mapX = $gamePlayer.x;
            this.mapY = $gamePlayer.y;
        }

        setFastTravelCharacterChipData() {
            this.characterName = $gamePlayer.characterName();
            this.characterIndex = $gamePlayer.characterIndex();
        }

        setIndex(index) {
            this.index = index;
        }

        getIndex() {
            const index = this.index;
            this.index = -1;
            return index;
        }

        isCharacterName() {
            return this.characterName !== null;
        }

        clear() {
            this.characterName = null;
            this.characterIndex = 0;
        }

        setFastTravelSelect(id) {
            const list = NuunFastTravelManager.fastTravelListFilter(id);
            if (!list.length) return this.setIndex(-1);
            if (this.index >= 0 && list[this.index] && NuunFastTravelManager.isEnabled(list[this.index])) {
                return this.setInitFastTravelLocate(list, this.index);
            }
            const x = $gamePlayer._newX;
            const y = $gamePlayer._newY;
            let minDistance = Infinity;
            let appIndex = -1;
            list.forEach((fastTravel, index) => {
                if (!NuunFastTravelManager.isEnabled(fastTravel)) return;
                const event = $gameMap.getFastTravelEvent(fastTravel.EventId);
                if (event) {
                    const distance = $gameMap.distance(x, y, event.x, event.y);
                    if (distance < minDistance) {
                        minDistance = distance;
                        appIndex = index;
                    }
                }
            });
            this.setInitFastTravelLocate(list, appIndex);
            this.setIndex(appIndex);
        }

        setInitFastTravelLocate(list, index) {
            if (NuunFastTravelManager.isFixedCharacter()) return;
            const fastTravel = this.fastTravelAt(list, index);
            if (!fastTravel) return;
            if (!NuunFastTravelManager.isEnabled(fastTravel)) return;
            const event = $gameMap.getFastTravelEvent(fastTravel.EventId);
            if (event) {
                $gamePlayer.fastTravelLocateTransfer(event.x, event.y);
            }
        }

        fastTravelAt(list, index) {
            return index >= 0 ? list[index] : null;
        }

    };

    NuunFastTravelManager.fastTravelData = new FastTravelData();

    const _Scene_Map_initialize = Scene_Map.prototype.initialize;
    Scene_Map.prototype.initialize = function() {
        _Scene_Map_initialize.call(this);
        this._fastTravelMap = false;
        this._cancelFastTravel = false;
    };

    const _Scene_Map_createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
    Scene_Map.prototype.createDisplayObjects = function() {
        this.setupFastTravel();
        _Scene_Map_createDisplayObjects.apply(this, arguments);
    };

    Scene_Map.prototype.createFastTravel = function() {
        this.createFastTravelHelpWindow();
        this.createFastTravelWindow();
        this._fastTravel.hide();
    };

    Scene_Map.prototype.createFastTravelHelpWindow = function() {
        const rect = this.fastTravelHelpWindowRect();
        this._fastTravelHelpWindow = new Window_FastTravelHelp(rect);
        this.addWindow(this._fastTravelHelpWindow);
    };
    
    Scene_Map.prototype.createFastTravelWindow = function() {
        const rect = this.fastTravelWindowRect();
        this._fastTravel = new Window_FastTravel(rect);
        this._fastTravel.setHandler("ok", this.fastTravelOk.bind(this));
        this._fastTravel.setHandler("cancel", this.fastTravelCancel.bind(this));
        this._fastTravel.setHelpWindow(this._fastTravelHelpWindow);
        this.addWindow(this._fastTravel);
    };

    Scene_Map.prototype.fastTravelHelpWindowRect = function() {
        const wx = NuunFastTravelManager.fastTravelParams(10) || 0;
        const wy = NuunFastTravelManager.fastTravelParams(11) || 0;
        const width = NuunFastTravelManager.fastTravelParams(12);
        const ww = Math.min(Graphics.boxWidth - wx, width > 0 ? width : Graphics.boxWidth);
        const wh = this.calcWindowHeight(1, true);
        return new Rectangle(wx, wy, ww, wh);
    };

    Scene_Map.prototype.fastTravelWindowRect = function() {
        const wx = NuunFastTravelManager.fastTravelParams(15) || 0;
        const wy = NuunFastTravelManager.fastTravelParams(16) || 0;
        const width = NuunFastTravelManager.fastTravelParams(17);
        const ww = Math.min(Graphics.boxWidth - wx, width > 0 ? width : Graphics.boxWidth);
        const wh = this.calcWindowHeight(NuunFastTravelManager.fastTravelParams(18), true);
        return new Rectangle(wx, wy, ww, wh);
    };

    Scene_Map.prototype.setupFastTravel = function() {
        this._fastTravelMap = $dataMap && $dataMap.meta.FastTravelMap;
        if (this._fastTravelMap) {
            this._cancelFastTravel = $gameTemp.fastTravelCommand || false;
            $gameTemp.fastTravelCommand = false;
            this.setFastTravelCharacter();
        } else if (NuunFastTravelManager.fastTravelData.isCharacterName()) {
            this.resetFastTravel();
        }
    };

    Scene_Map.prototype.setFastTravelCharacter = function() {
        const _fastTravelData = NuunFastTravelManager.getFastTravelData();
        if (NuunFastTravelManager.fastTravelParams(5)) {
            if (!_fastTravelData.isCharacterName()) {
                _fastTravelData.setFastTravelCharacterChipData();
            }
            const actor = $gameParty.leader();
            actor.setCharacterImage(NuunFastTravelManager.fastTravelParams(5), NuunFastTravelManager.fastTravelParams(6));
            $gamePlayer.refresh();
        }
    };

    Scene_Map.prototype.resetFastTravel = function() {
        const _fastTravelData = NuunFastTravelManager.getFastTravelData();
        const actor = $gameParty.leader();
        actor.setCharacterImage(_fastTravelData.characterName, _fastTravelData.characterIndex);
        _fastTravelData.clear();
        $gamePlayer.refresh();
    };

    const _Scene_Map_createAllWindows = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _Scene_Map_createAllWindows.call(this);
        if (this._fastTravelMap) {
            this.createFastTravel();
            const id = NuunFastTravelManager.getFastTravelId(NuunFastTravelManager.getMetaCode($dataMap, "FastTravelMap"));
            if (id < 0) return this.terminateFastTravel();
            this.openFastTravel(id);
            const event = this._fastTravel.getFastTravelEvent(0);
            if (event) {
                //$gamePlayer.locate(event.x, event.y);
            }
            $gamePlayer.setDirection(2);
        }
        $gamePlayer.setDirectionFix($dataMap && !!$dataMap.meta.FastTravelMap);
    };

    const _Scene_Map_createButtons = Scene_Map.prototype.createButtons;
    Scene_Map.prototype.createButtons = function() {
        _Scene_Map_createButtons.apply(this, arguments);
        if (ConfigManager.touchUI) {
            if (this.needsCancelFastTravelButton()) {
                this.createCancelFastTravelButton();
            }
        }
    };

    Scene_Map.prototype.needsCancelFastTravelButton = function() {
        return this._cancelFastTravel;
    };

    Scene_Map.prototype.createCancelFastTravelButton = function() {
        this._cancelFastTravelButton = new Sprite_Button("cancel");
        this._cancelFastTravelButton.x = (NuunFastTravelManager.fastTravelParams(20) ? 0 : Graphics.boxWidth - this._cancelFastTravelButton.width - 4) + NuunFastTravelManager.fastTravelParams(21);
        this._cancelFastTravelButton.y = this.fastTravelButtonY();
        this.addWindow(this._cancelFastTravelButton);
    };

    Scene_Map.prototype.fastTravelButtonY = function() {
        return (NuunFastTravelManager.fastTravelParams(20) ? 0 : 72) + NuunFastTravelManager.fastTravelParams(22);
    };

    const _Scene_Map_isMenuEnabled = Scene_Map.prototype.isMenuEnabled;
    Scene_Map.prototype.isMenuEnabled = function() {
        return _Scene_Map_isMenuEnabled.apply(this, arguments) && !this._fastTravelMap;
    };

    Scene_Map.prototype.isFastTravelActive = function() {
        return this._fastTravelMap ? !this._fastTravel.active : true;
    };

    Scene_Map.prototype.fastTravelOk = function() {
        const data = this._fastTravel.getFastTravelData();
        let result = false;
        if (data) {
            const destination = data.Destination;
            if (NuunFastTravelManager.fastTravelParams(1)) {
                result = $gamePlayer.startFastTravelEvent(this.getFastTravelEvent());
            } else if (destination) {
                if (destination.DestinationMapLocation?.mapId > 0) {
                    const location = destination.DestinationMapLocation;
                    $gamePlayer.setDirectionFix(false);
                    $gamePlayer.reserveTransfer(location.mapId, location.x, location.y, destination.Direction, 0);
                    result = true;
                } else if (destination.DestinationMapId > 0) {
                    $gamePlayer.setDirectionFix(false);
                    $gamePlayer.reserveTransfer(destination.DestinationMapId, destination.DestinationMapX, destination.DestinationMapY, destination.Direction, 0);
                    result = true;
                }
            }
            if (data.CommonEvent > 0) {
                $gameTemp.reserveCommonEvent(data.CommonEvent);
                result = true;
            }
        }
        if (result) {
            this._fastTravel.deactivate();
            this._fastTravel.hide();
        } else {
            this._fastTravel.activate();
        }
    };

    Scene_Map.prototype.openFastTravel = function(id) {
        this._fastTravel.show();
        this._fastTravel.setup(id);
        const index = NuunFastTravelManager.getFastTravelData().getIndex();
        this._fastTravel.select(index);
        if (NuunFastTravelManager.isFixedCharacter()) {
            const event = this._fastTravel.getFastTravelEvent(index);
            if (event) {
                $gameMap.setFastTravelScrollPosition(event.x, event.y);
            }
        }
        this._fastTravel.activate();
    };

    Game_Map.prototype.setFastTravelScrollPosition = function(x, y) {//キャラクター固定用
        this.startFastTravelScroll(x, y);
        this._fastTravelScrollDuration = 1;
        this._fastTravelScrollElapsed = 0;
        this.updateFastTravelScroll();
    };

    Scene_Map.prototype.getFastTravelEvent = function() {
        const fastTravel = this._fastTravel.getFastTravelData();
        return fastTravel ? $gameMap.getFastTravelEvent(fastTravel.EventId) : null;
    };

    Scene_Map.prototype.terminateFastTravel = function() {
        this.fastTravelCancel(true);
    };

    Scene_Map.prototype.fastTravelCancel = function(force = false) {
        const data = NuunFastTravelManager.getFastTravelData();
        if ((force || this._cancelFastTravel) && data.mapId > 0) {
            $gamePlayer.setDirectionFix(false);
            $gamePlayer.reserveTransfer(data.mapId, data.mapX, data.mapY, data.direction, 0);
            if (this._fastTravel) {
                this._fastTravel.deactivate();
                this._fastTravel.hide();
            }
        } else if (this._fastTravel) {
            this._fastTravel.activate();
        }
    };


    function Window_FastTravel() {
        this.initialize(...arguments);
    }
    
    Window_FastTravel.prototype = Object.create(Window_Selectable.prototype);
    Window_FastTravel.prototype.constructor = Window_FastTravel;

    window.Window_FastTravel = Window_FastTravel;
    
    Window_FastTravel.prototype.initialize = function(rect) {
        Window_Selectable.prototype.initialize.call(this, rect);
        this.opacity = NuunFastTravelManager.fastTravelParams(19) ? 255 : 0;       
    };

    Window_FastTravel.prototype.setup = function(id) {
        this._data = this.fastTravelListFilter(id);
        this.refresh();
    };

    Window_FastTravel.prototype.fastTravelListFilter = function(id) {
        return NuunFastTravelManager.fastTravelListFilter(id);
    };

    Window_FastTravel.prototype.maxItems = function() {
        return this._data ? this._data.length : 1;
    };

    Window_FastTravel.prototype.itemAt = function(index) {
        return this._data && index >= 0 ? this._data[index] : null;
    };

    Window_FastTravel.prototype.getFastTravelMap = function() {
        const data = this.itemAt(this.index());
        return data && !!data.Destination ? data.Destination : null;
    };

    Window_FastTravel.prototype.getFastTravelData = function() {
        const data = this.itemAt(this.index());
        return data ? data : null;
    };

    Window_FastTravel.prototype.drawItem = function(index) {
        const fastTravel = this.itemAt(index);
        if (fastTravel) {
            const rect = this.itemLineRect(index);
            const enabled = this.isEnabled(fastTravel);
            this.changePaintOpacity(enabled);
            if (enabled) {
                this.drawItemName(fastTravel, rect.x, rect.y, rect.width);
            } else {
                this.drawText(NuunFastTravelManager.unknownDataLength(fastTravel.FastTravelName), rect.x, rect.y, rect.width);
            }
            this.changePaintOpacity(1);
        }
    };

    Window_FastTravel.prototype.drawItemName = function(data, x, y, width) {
        if (data) {
            const iconY = y + (this.lineHeight() - ImageManager.iconHeight) / 2;
            const textMargin = ImageManager.iconWidth + 4;
            const itemWidth = Math.max(0, width - textMargin);
            this.resetTextColor();
            this.drawIcon(data.IconIndex, x, iconY);
            this.drawText(data.FastTravelName, x + textMargin, y, itemWidth);
        }
    };

    Window_FastTravel.prototype.isEnabled = function(data) {
        return NuunFastTravelManager.isEnabled(data);
    };

    Window_FastTravel.prototype.isCurrentItemEnabled = function() {
        const fastTravel = this.itemAt(this.index());
        return fastTravel ? this.isEnabled(fastTravel) : false;
    };

    Window_FastTravel.prototype.select = function(index) {
        Window_Selectable.prototype.select.call(this, index);
        if (!this._data) return;
        const item = this.isCurrentItemEnabled() ? this.itemAt(index) : null;
        this.setHelpText(item?.FastTravelText || "");
        this.setFastTravelSubWindow(item);
        const event = item && this.getFastTravelEvent(index);
        if (!event) {
            $gameMap.clearFastTravelScroll();
            return;
        }
        if (!NuunFastTravelManager.isFixedCharacter()) {
            $gamePlayer.fastTravelLocate(event.x, event.y);
        }
        $gameMap.startFastTravelScroll(event.x, event.y);
    };

    Window_FastTravel.prototype.getFastTravelEvent = function(index) {
        const fastTravel = this.itemAt(index);
        return fastTravel ? $gameMap.getFastTravelEvent(fastTravel.EventId) : null;
    };

    Window_FastTravel.prototype.setHelpWindow = function(helpWindow) {
        this._fastTravelHelpWindow = helpWindow;
    };

    Window_FastTravel.prototype.setSubWindow = function(setSubWindow) {
        this._setSubWindow = setSubWindow;
    };

    Window_FastTravel.prototype.setHelpText = function(text) {
        if (this._fastTravelHelpWindow) {
            this._fastTravelHelpWindow.setHelpText(text);
        }
    };

    Window_FastTravel.prototype.setFastTravelSubWindow = function(fastTravel) {

    };


    function Window_FastTravelHelp() {
        this.initialize(...arguments);
    }
    
    Window_FastTravelHelp.prototype = Object.create(Window_Selectable.prototype);
    Window_FastTravelHelp.prototype.constructor = Window_FastTravelHelp;
    
    Window_FastTravelHelp.prototype.initialize = function(rect) {
        Window_Selectable.prototype.initialize.call(this, rect);
        this.fastTravelText = null;
        this.opacity = NuunFastTravelManager.fastTravelParams(14) ? 255 : 0;
    };

    Window_FastTravelHelp.prototype.setHelpText = function(text) {
        if (this.fastTravelText !== text) {
            this.fastTravelText = text;
            this.refresh();
        }
    };

    Window_FastTravelHelp.prototype.refresh = function() {
        Window_Selectable.prototype.refresh.call(this);
        const rect = this.itemLineRect(0);
        if (this.fastTravelText) {
            this.drawTextEx(this.fastTravelText, rect.x, rect.y, rect.width);
        }
    };
    

    const _Game_Map_setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        _Game_Map_setup.apply(this, arguments);
        this.clearFastTravelScroll();
        if (this.isFastTravelMap()) {
            NuunFastTravelManager.fastTravelData.setup();
        }
    };

    Game_Map.prototype.clearFastTravelScroll = function() {
        this._fastTravelScrollStartX = 0;
        this._fastTravelScrollStartY = 0;
        this._fastTravelScrollTargetX = 0;
        this._fastTravelScrollTargetY = 0;
        this._fastTravelScrollDuration = 0;
        this._fastTravelScrollElapsed = 0;
    };

    Game_Map.prototype.startFastTravelScroll = function(x, y) {
        this._fastTravelScrollStartX = this._displayX;
        this._fastTravelScrollStartY = this._displayY;
        const tx = x - $gamePlayer.centerX();
        const ty = y - $gamePlayer.centerY();
        const endX = this.width() - this.screenTileX();
        const endY = this.height() - this.screenTileY();
        this._fastTravelScrollTargetX = this.isLoopHorizontal() ? this._displayX + this.deltaX(this.roundX(tx), this._displayX) : endX < 0 ? endX / 2 : tx.clamp(0, endX);
        this._fastTravelScrollTargetY = this.isLoopVertical() ? this._displayY + this.deltaY(this.roundY(ty), this._displayY) : endY < 0 ? endY / 2 : ty.clamp(0, endY);
        this._fastTravelScrollElapsed = 0;
        const moving = this._fastTravelScrollTargetX !== this._displayX || this._fastTravelScrollTargetY !== this._displayY;
        this._fastTravelScrollDuration = moving ? Math.max(1, Math.round(NuunFastTravelManager.fastTravelParams(4)?? 20)) : 0;
    };

    Game_Map.prototype.isFastTravelScrolling = function() {
        return this._fastTravelScrollElapsed < this._fastTravelScrollDuration;
    };

    Game_Map.prototype.fastTravelScrollEasing = function(t) {
        return 1 - Math.pow(1 - t, 3);
    };

    Game_Map.prototype.isFastTravelMap = function() {
        return $dataMap && $dataMap.meta.FastTravelMap;
    };

    const _Game_Map_updateScroll = Game_Map.prototype.updateScroll;
    Game_Map.prototype.updateScroll = function() {
        const busy = this.isScrolling();
        _Game_Map_updateScroll.apply(this, arguments);
        if (busy) {
            if (this.isFastTravelScrolling()) this.clearFastTravelScroll();
        } else if (this.isFastTravelMap()) {
            this.updateFastTravelScroll();
        }
    };

    Game_Map.prototype.updateFastTravelScroll = function() {
        if (!this.isFastTravelScrolling()) return;
        const t = ++this._fastTravelScrollElapsed / this._fastTravelScrollDuration;
        const rate = this.fastTravelScrollEasing(t);
        const x = this._fastTravelScrollStartX + (this._fastTravelScrollTargetX - this._fastTravelScrollStartX) * rate;
        const y = this._fastTravelScrollStartY + (this._fastTravelScrollTargetY - this._fastTravelScrollStartY) * rate;
        const dx = this.deltaX(this.roundX(x), this._displayX);
        const dy = this.deltaY(this.roundY(y), this._displayY);
        if (dx > 0) this.scrollRight(dx);
        if (dx < 0) this.scrollLeft(-dx);
        if (dy > 0) this.scrollDown(dy);
        if (dy < 0) this.scrollUp(-dy);
    };

    Game_Map.prototype.getFastTravelEvent = function(eventId) {
        return NuunFastTravelManager.getTagCode(this, eventId);
    };

    Game_Map.prototype.openFastTravel = function(id, x, y) {
        if (id <= 0 || $gameParty.inBattle() || $gameMessage.isBusy()) return;
        $gameTemp.fastTravelCommand = true;
        NuunFastTravelManager.fastTravelData.setFastTravelMapData();
        $gamePlayer.reserveTransfer(id, x, y, 2, 0);
    };

    Game_Player.prototype.fastTravelLocateTransfer = function(x, y) {
        this._newX = x;
        this._newY = y;
    };

    Game_Player.prototype.fastTravelLocate = function(x, y) {
        Game_Character.prototype.locate.call(this, x, y);
        this._followers.synchronize(x, y, this.direction());
    };

    Game_Player.prototype.startFastTravelEvent = function(event) {
        if (!$gameMap.isEventRunning() && event) {
            event.start();
            return event.isStarting();
        }
        return false;
    };

    const _Game_Player_canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() {
        if ($dataMap && $dataMap.meta.FastTravelMap) {
            return false;
        }
        return _Game_Player_canMove.apply(this, arguments);
    };

    const _Game_Follower_isVisible = Game_Follower.prototype.isVisible;//暫定
    Game_Follower.prototype.isVisible = function() {
        if ($dataMap && $dataMap.meta.FastTravelMap) {
            return false;
        }
        return _Game_Follower_isVisible.call(this);
    };

    
})();