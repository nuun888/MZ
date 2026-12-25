/*:-----------------------------------------------------------------------------------
 * NUUN_Inventory.js
 * 
 * Copyright (C) 2026 NUUN
 * -------------------------------------------------------------------------------------
 */
/*:
 * @target MZ
 * @plugindesc Inventory Slot Management(Free Version)
 * @author NUUN
 * @version 1.1.0
 * 
 * @help
 * Adds a slot-based inventory management system.
 * 
 * Items with a limited number of uses, as well as weapons and armor, are treated as unique items and are stored individually, with only one item per slot.
 * 
 * Main Features
 * Manage inventory slots for items, weapons, and armor collectively.
 * Manage weapons and armor individually in separate slots.
 * Set the maximum quantity of items per slot.
 * Discard items, weapons, and armor.
 * Change the maximum number of inventory slots.
 * Store items that could not be obtained due to inventory limits as lost items.
 * 
 * 
 * Notetags for Items, Weapons, and Armor
 * <MaxSlotItems:[num]>
 * Sets the maximum quantity of items per slot.
 * [num]: Maximum quantity per slot
 * Note: This notetag applies only to items.
 * If <MaxSlotItems:1> is specified, the item becomes a unique item.
 * 
 * <MaxItems:[num]>
 * Sets the maximum quantity that can be held for each item, weapon, or armor.
 * [num]: Maximum quantity
 * 
 * <CannotDiscardItem> Prevents the specified item, weapon, or armor from being discarded.
 * 
 * <NoLostItem> Prevents the item from being registered as a lost item when it cannot be obtained due to inventory limits.
 * 
 * <ItemWeight:[num]> Sets the weight of an item, weapon, or armor.
 * [num]: Weight
 * If omitted, the weight is treated as 0.
 * 
 * Controls
 * Item List Screen (Menu)
 * 
 * Keyboard Controls
 * When the key symbol name is left blank:
 * Hold the OK key or the left mouse button to discard an item.
 * 
 * When a key symbol name is specified:
 * Press the key assigned in the Item Discard Key setting or hold
 * the left mouse button to discard an item.
 * If the discard key is disabled, items cannot be discarded using the keyboard.
 * 
 * Gamepad Controls
 * When the key symbol name is left blank:
 * Hold the OK button to discard an item.
 * 
 * When a key symbol name is specified:
 * Press the button assigned in the Item Discard Gamepad Button setting
 * to discard an item.
 * If the gamepad button code is invalid, items cannot be discarded using the gamepad.
 * However, if the assigned button conflicts with an existing button mapping,
 * the discard operation will automatically switch to the Y button (top button).
 * 
 * Redefinition
 * Game_Actor.prototype.bestEquipItem
 * Game_Actor.prototype.releaseUnequippableItems
 * Game_Party.prototype.items
 * Game_Party.prototype.weapons
 * Game_Party.prototype.armors
 * Game_Party.prototype.maxItems
 * Scene_Equip.prototype.executeEquipChange
 * Window_ItemList.prototype.makeItemList
 * Window_ItemList.prototype.drawItemNumber
 * Window_ItemList.prototype.numberWidth
 * Window_ShopBuy.prototype.price
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, the official forum, or authorized retailers.
 * 
 * Log
 * 12/25/2026 Ver.1.1.0
 * Added a weight management system.
 * Added a plugin command to increase or decrease the maximum weight capacity.
 * Added a feature that reduces movement speed and disables dashing when the weight capacity is exceeded.
 * Added an overweight check switch.
 * Fixed an issue where unique item data was not correctly referenced when optimizing equipment.
 * Fixed an issue where unique item data was not correctly referenced when changing equipment through event commands.
 * Fixed the process for removing equipment that no longer meets the equipment requirements.
 * Fixed the lost item registration process when obtaining items beyond the maximum item quantity.
 * Fixed the mouse long-press detection when discarding items.
 * Changed the internal processing of the item discard window.
 * Revised and optimized some internal processes.
 * 12/8/2026 Ver.1.0.5
 * Fixed an issue where unique item data was not correctly referenced when selling items in the shop.
 * 12/7/2026 Ver.1.0.4
 * Fixed an issue where unique item data was not properly registered when changing equipment.
 * Changed item discarding so that only unique items are limited to one item at a time.
 * Fixed an issue where the maximum quantity per slot for individual items could not be changed afterward.
 * 12/5/2026 Ver.1.0.3
 * Fixed an issue where the SE was not played when discarding items.
 * Fixed an issue where long-press detection was performed even when the item discard key was enabled.
 * Changed the behavior so that when the item discard symbol is enabled, items cannot be discarded using the keyboard or gamepad if the corresponding key or button is disabled.
 * 11/30/2026 Ver.1.0.2
 * Added a feature to specify items, weapons, and armor that will not be registered as lost items.
 * Fixed an issue where items were not displayed during battle tests.
 * Fixed an issue where an infinite loop occurred when the maximum quantity per slot was set to 0.
 * Fixed equipment sealing processing.
 * 11/29/2026 Ver.1.0.1
 * Removed unnecessary processing.
 * Corrected the acquisition check switch description in the Check Item Acquisition command.
 * 11/28/2026 Ver.1.0.0
 * First edition.
 * 
 * @command IsAmountSlotItem
 * @text Check Item Acquisition
 * @desc Checks whether the specified quantity of items can be obtained.
 *
 * @arg ItemId
 * @text Item ID
 * @desc Specify the item to check for acquisition.
 * @type item
 * @default 0
 *
 * @arg WeaponId
 * @text Weapon ID
 * @desc Specify the weapon to check for acquisition.
 * @type weapon
 * @default 0
 *
 * @arg ArmorId
 * @text Armor ID
 * @desc Specify the armor to check for acquisition.
 * @type armor
 * @default 0
 *
 * @arg Amount
 * @text Quantity
 * @desc Specify the quantity to check for acquisition.
 * @type number
 * @min 0
 * @default 1
 *
 * @arg SwitchId
 * @text Acquisition Check Switch
 * @desc Switch ID for the acquisition check result. True if the item cannot be obtained.
 * @type switch
 * @default 0
 * 
 * @command AdditionMaxSlotItem
 * @text Increase Maximum Slots
 * @desc Adds the specified value to the maximum number of inventory slots.
 *
 * @arg AdditionNum
 * @text Slots to Add
 * @desc Specify the number of slots to add.
 * @type number
 * @min -999999999
 * @default 0
 * 
 * @command GainPartyWeight
 * @desc Adds the specified value to the maximum weight capacity.
 * @text Increase Maximum Weight Capacity
 * 
 * @arg Weight
 * @desc Specifies the amount to add to the maximum weight capacity.
 * @text Weight Capacity to Add
 * @type number
 * @min -999999999
 * @default 0
 * 
 * @command GainLostItem
 * @text Retrieve Lost Items
 * @desc Retrieves items stored as lost items.
 * 
 * 
 * 
 * @param MaxSlotNum
 * @text Maximum Inventory Slots
 * @desc Sets the maximum number of inventory slots for items, weapons, and armor. Set to 0 for unlimited slots.
 * @type number
 * @default 100
 *
 * @param ItemMaxSlotNum
 * @text Maximum Items Per Slot
 * @desc Sets the maximum quantity of items that can be stored in a single slot.
 * @type number
 * @min 1
 * @default 99
 * 
 * @param ItemMaxNum
 * @text Maximum Item Quantity
 * @desc Sets the maximum quantity of each item that can be held. Set to 0 for a limit of 9999.
 * @type number
 * @default 0
 *
 * @param NumberDigits
 * @text Quantity Display Digits
 * @desc Sets the display width for item quantities. Example: 000 reserves space for 3 digits.
 * @type string
 * @default 00
 * 
 * @param ItemNumPrefix
 * @text Quantity Prefix
 * @desc Sets the text displayed before the item quantity.
 * @type string
 * @default :
 *
 * @param InventorySlotVar
 * @text Maximum Slot Variable
 * @desc Specifies the variable ID used to store the maximum number of inventory slots.
 * @type variable
 * @default 0
 * 
 * @param WeightSetting
 * @text Weight Settings
 * @default ------------------------------
 * 
 * @param WeightText
 * @text Weight Display Text
 * @desc Sets the label for weight displayed in the inventory info window.
 * @type string
 * @default Weight
 * @parent WeightSetting
 * 
 * @param PartyDefaultMaxWeightCapacity
 * @text Base Maximum Weight Capacity
 * @desc Sets the base maximum weight capacity. Set to -1 for unlimited weight capacity.
 * @type number
 * @default 1000
 * @min -1
 * @parent WeightSetting
 * 
 * @param WeightCapacitySwitch
 * @text Overweight Check Switch
 * @desc Specifies the switch that turns ON when the carried weight exceeds the maximum weight capacity. Set to 0 to disable.
 * @type switch
 * @default 0
 * @parent WeightSetting
 * 
 * @param InventoryInfoWindowSetting
 * @text Inventory Info Window Settings
 * @default ------------------------------
 *
 * @param SlotNumText
 * @text Slot Count Text
 * @desc Sets the label displayed for the slot count in the inventory info window.
 * @type string
 * @default Slots
 * @parent InventoryInfoWindowSetting
 *
 * @param ShowInventoryInfo
 * @text Show Inventory Info Window
 * @desc Sets whether to display the inventory info window.
 * @type boolean
 * @default true
 * @parent InventoryInfoWindowSetting
 * 
 * @param ItemDiscardWindowSetting
 * @text Item Discard Window Settings
 * @default ------------------------------
 *
 * @param ItemDiscardText
 * @text Item Discard Text
 * @desc Sets the message displayed in the item discard window.
 * @type string
 * @default How many items do you want to discard?
 * @parent ItemDiscardWindowSetting
 * 
 * @param ItemDiscardSe
 * @text Item Discard Window SE
 * @desc Specifies the SE to play when the item discard window is opened.
 * @type struct<SelectSE>
 * @default {"name":"Decision2","volume":"90","pitch":"100","pan":"0"}
 * @parent ItemDiscardWindowSetting
 *
 * @param ItemDiscardKeySetting
 * @text Item Discard Key Settings
 * @default ------------------------------
 * @parent ItemDiscardWindowSetting
 * 
 * @param DiscardKeyCode
 * @text Item Discard Key
 * @desc Specifies the keyboard key used to open the item discard window.
 * @type select
 * @option None
 * @value -1
 * @option Delete
 * @value 46
 * @option D
 * @value 68
 * @option F
 * @value 70
 * @option G
 * @value 71
 * @option R
 * @value 82
 * @option T
 * @value 84
 * @default 46
 * @parent ItemDiscardKeySetting
 *
 * @param DiscardGamePadCode
 * @text Item Discard Gamepad Button
 * @desc Specifies the gamepad button used to open the item discard window.
 * @type select
 * @option None
 * @value -1
 * @option A (Bottom Button)
 * @value 0
 * @option B (Right Button)
 * @value 1
 * @option X (Left Button)
 * @value 2
 * @option Y (Top Button)
 * @value 3
 * @option LB
 * @value 4
 * @option RB
 * @value 5
 * @option LT
 * @value 6
 * @option RT
 * @value 7
 * @option Back
 * @value 8
 * @option Start
 * @value 9
 * @option Left Stick Press
 * @value 10
 * @option Right Stick Press
 * @value 11
 * @option Left Stick Up
 * @value 12
 * @option Left Stick Down
 * @value 13
 * @option Left Stick Left
 * @value 14
 * @option Left Stick Right
 * @value 15
 * @option
 * @value 16
 * @option Right Stick Up
 * @value 21
 * @option Right Stick Down
 * @value 22
 * @option Right Stick Left
 * @value 23
 * @option Right Stick Right
 * @value 24
 * @default 3
 * @min -1
 * @parent ItemDiscardKeySetting
 *
 * @param DiscardKeyName
 * @text Key Symbol Name
 * @desc Sets the discard key symbol. If blank, hold OK to discard.
 * @type string
 * @default discard
 * @parent ItemDiscardKeySetting
 * 
 */
/*~struct~SelectSE:
 * 
 * @param name
 * @text SE file
 * @desc Specifies the SE file to play.
 * @type file
 * @dir audio/se/
 * 
 * @param volume
 * @text Volume
 * @desc Volume
 * @type number
 * @default 90
 * 
 * @param pitch
 * @text Pitch
 * @desc Pitch
 * @type number
 * @default 100
 * 
 * @param pan
 * @text Pan
 * @desc Pan
 * @type number
 * @max 100
 * @min -100
 * @default 0
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc インベントリスロット管理（無料版）
 * @author NUUN
 * @version 1.1.0
 * 
 * @help
 * インベントリにスロット管理機能を追加します。
 * 
 * 使用回数が設定されているアイテム、および武器、防具は固有アイテムとなり1スロットにつき1個のみ格納されます。
 * 
 * 主な機能
 * アイテム、武器、防具のスロット数を一括管理。
 * 武器、防具をスロットごとに個別管理。
 * 1スロットあたりの最大所持数を設定可能。
 * アイテム、武器、防具の破棄機能。
 * インベントリの最大スロット数を変更可能。
 * 所持上限を超えて入手できなかったアイテムを紛失アイテムとして管理。
 * 
 * 
 * アイテム、武器、防具のメモ欄
 * <MaxSlotItems:[num]> 1スロットあたりの最大所持数を設定します。
 * [num]:1スロットあたりの最大所持数
 * ※アイテムにのみ適用されます。
 * <MaxSlotItems:1>の場合、固有アイテムになります。
 * 
 * <MaxItems:[num]> アイテム、武器、防具ごとの最大所持数を設定します。
 * [num]:最大所持数
 * 
 * <CannotDiscardItem> 指定したアイテム、武器、防具を破棄できないようにします。
 * 
 * <NoLostItem> 所持上限を超えて入手できなかった場合に、紛失アイテムとして登録しません。
 * 
 * <ItemWeight:[num]> アイテム、武器、防具の重量を設定します。
 * [num]:重量
 * 未設定の場合は重量0として扱います。
 * 
 * 
 * アイテム一覧画面（メニュー）
 * 
 * キー操作
 * キーシンボル名が未入力の場合
 * 決定キーの長押し、またはマウスの左クリック長押しでアイテムを捨てます。
 * 
 * キーシンボル名が入力されている場合
 * アイテム破棄キーで設定したキーを押すか、マウスの左クリック長押しでアイテムを捨てます。
 * アイテム破棄キーが無効の場合は、キーボードでアイテムを捨てることはできません。
 * 
 * ゲームパッド操作
 * キーシンボル名が未入力の場合
 * 決定ボタンの長押しでアイテムを捨てます。
 * 
 * キーシンボル名が入力されている場合
 * アイテム破棄ゲームパッドボタンで設定したボタンを押してアイテムを捨てます。
 * ゲームパッドのボタンコードが無効の場合は、ゲームパッドでアイテムを捨てることはできません。
 * ただし、設定したボタンが既存のキー割り当てと重複している場合は、Yボタン（上ボタン）でアイテムを捨てる操作に切り替わります。
 * 
 * 再定義
 * Game_Actor.prototype.bestEquipItem
 * Game_Actor.prototype.releaseUnequippableItems
 * Game_Party.prototype.items
 * Game_Party.prototype.weapons
 * Game_Party.prototype.armors
 * Game_Party.prototype.maxItems
 * Scene_Equip.prototype.executeEquipChange
 * Window_ItemList.prototype.makeItemList
 * Window_ItemList.prototype.drawItemNumber
 * Window_ItemList.prototype.numberWidth
 * Window_ShopBuy.prototype.price
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、公式フォーラム、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 更新履歴
 * 2026/12/25 Ver.1.1.0
 * 重量管理機能を追加。
 * 最大所持重量を加算、減算するプラグインコマンドを追加。
 * 重量超過時に移動速度が低下し、ダッシュができなくなる機能を追加。
 * 重量超過判定スイッチを追加。
 * 最強装備時に固有データが正しく参照されるように修正。
 * イベントコマンドによる装備変更時に固有データが正しく参照されるように修正。
 * 装備条件を満たさなくなった装備品の解除処理を修正。
 * 最大所持数を超えてアイテムを入手した際の紛失アイテム登録処理を修正。
 * アイテム破棄時のマウス長押し判定処理を修正。
 * アイテム破棄ウィンドウの内部処理を変更。
 * 一部処理の見直し及び最適化。
 * 2026/12/8 Ver.1.0.5
 * ショップ画面の売却で固有データが正しく参照されない問題を修正。
 * 2026/12/7 Ver.1.0.4
 * 装備交換時に固有データが正常に登録されない問題を修正。
 * アイテム破棄で捨てられる数を固有アイテムのみ１つまでに修正。
 * アイテムごとの1スロット最大数の設定値が後から変更できない問題を修正。
 * 2026/12/5 Ver.1.0.3
 * アイテム破棄時のSEが再生されない問題を修正。
 * アイテム破棄キーが有効な場合でもキーの長押し判定が行われる問題を修正。
 * アイテム破棄シンボルが有効でキー、ボタンそれぞれが無効の場合は実行しないように仕様変更。
 * 2026/11/30 Ver.1.0.2
 * 紛失物アイテムとして登録しないアイテム、武器、防具を設定できる機能を追加。
 * バトルテスト時にアイテムが表示されなくなる問題を修正。
 * 1スロットの最大所持数が0に設定されている場合に無限ループが発生する問題を修正。
 * 装備封印時の処理を修正。
 * 2026/11/29 Ver.1.0.1
 * 不要な処理を削除。
 * アイテム入手可能判定の入手判定スイッチの説明を修正。
 * 2026/11/28 Ver.1.0.0
 * 初版
 * 
 * @command IsAmountSlotItem
 * @desc 指定の個数のアイテムの入手が可能か判定します。
 * @text アイテム入手可能判定
 * 
 * @arg ItemId
 * @text アイテムID
 * @desc 入手判定を行うアイテムを指定します。
 * @type item
 * @default 0
 *
 * @arg WeaponId
 * @text 武器ID
 * @desc 入手判定を行う武器を指定します。
 * @type weapon
 * @default 0
 *
 * @arg ArmorId
 * @text 防具ID
 * @desc 入手判定を行う防具を指定します。
 * @type armor
 * @default 0
 * 
 * @arg Amount
 * @desc 入手判定を行う個数を指定します。
 * @text 入手個数
 * @type number
 * @min 0
 * @default 1
 * 
 * @arg SwitchId
 * @desc アイテムの入手判定結果を格納するスイッチIDを指定します。入手不可でtrueです。
 * @text 入手判定スイッチ
 * @type switch
 * @default 0
 * 
 * 
 * @command AdditionMaxSlotItem
 * @desc 最大スロット数を加算します。
 * @text 最大スロット数加算
 * 
 * @arg AdditionNum
 * @desc 加算するスロット数を指定します。
 * @text 加算スロット数
 * @type number
 * @min -999999999
 * @default 0
 * 
 * @command GainPartyWeight
 * @desc 最大所持重量を加算します。
 * @text 最大所持重量加算
 * 
 * @arg Weight
 * @desc 加算する最大所持重量を指定します。
 * @text 加算最大所持重量
 * @type number
 * @min -999999999
 * @default 0
 * 
 * @command GainLostItem
 * @desc 紛失アイテムを入手します。
 * @text 紛失アイテム入手
 * 
 * 
 * 
 * @param MaxSlotNum
 * @text 最大スロット数
 * @desc アイテム、武器、防具を含むインベントリ全体の最大スロット数を設定します。0で無制限
 * @type number
 * @default 100
 * 
 * @param ItemMaxSlotNum
 * @text 1スロットの最大所持数
 * @desc 1スロットに格納できるアイテムの最大所持数を設定します。
 * @type number
 * @min 1
 * @default 99
 * 
 * @param ItemMaxNum
 * @text アイテムの最大所持数
 * @desc アイテムごとの最大所持数を設定します。0で9999
 * @type number
 * @default 0
 * 
 * @param NumberDigits
 * @text 所持数の表示桁数
 * @desc 所持数の表示幅を指定します。例：000を指定すると3桁分の表示幅になります。
 * @type string
 * @default 00
 * 
 * @param ItemNumPrefix
 * @text 所持数の接頭文字
 * @desc アイテムの所持数の前に表示する文字列を設定します。
 * @type string
 * @default :
 * 
 * @param InventorySlotVar
 * @text 最大スロット数格納変数
 * @desc インベントリの最大スロット数を格納する変数IDを指定します。
 * @type variable
 * @default 0
 * 
 * @param WeightSetting
 * @text 重量設定
 * @default ------------------------------
 * 
 * @param WeightText
 * @text 重量表示テキスト
 * @desc インベントリ情報ウィンドウに表示する重量の項目名を設定します。
 * @type string
 * @default 重量
 * @parent WeightSetting
 * 
 * @param PartyDefaultMaxWeightCapacity
 * @text 基本最大所持重量
 * @desc 基本最大所持重量を設定します。-1で無制限。
 * @type number
 * @default 1000
 * @min -1
 * @parent WeightSetting
 * 
 * @param WeightCapacitySwitch
 * @text 重量超過判定スイッチ
 * @desc 所持重量が最大所持重量を超えている場合にONになるスイッチを指定します。0で無効。
 * @type switch
 * @default 0
 * @parent WeightSetting
 * 
 * @param InventoryInfoWindowSetting
 * @text インベントリ情報ウィンドウ設定
 * @default ------------------------------
 * 
 * @param SlotNumText
 * @text スロット数表示テキスト
 * @desc インベントリ情報ウィンドウに表示するスロット数の項目名を設定します。
 * @type string
 * @default スロット数
 * @parent InventoryInfoWindowSetting
 * 
 * @param ShowInventoryInfo
 * @text インベントリ情報ウィンドウ表示
 * @desc インベントリ情報ウィンドウを表示するか設定します。
 * @type boolean
 * @default true
 * @parent InventoryInfoWindowSetting
 * 
 * @param ItemDiscardWindowSetting
 * @text アイテム破棄ウィンドウ設定
 * @default ------------------------------
 * 
 * @param ItemDiscardText
 * @text アイテム破棄テキスト
 * @desc アイテム破棄ウィンドウに表示するメッセージを設定します。
 * @type string
 * @default アイテムをいくつ捨てますか？
 * @parent ItemDiscardWindowSetting
 * 
 * @param ItemDiscardSe
 * @text アイテム破棄SE
 * @desc アイテム破棄ウィンドウに再生するSEを指定します。
 * @type struct<SelectSE>
 * @default {"name":"Decision2","volume":"90","pitch":"100","pan":"0"}
 * @parent ItemDiscardWindowSetting
 * 
 * @param ItemDiscardKeySetting
 * @text アイテム破棄キー設定
 * @default ------------------------------
 * @parent ItemDiscardWindowSetting
 * 
 * @param DiscardKeyCode
 * @text アイテム破棄キー
 * @desc アイテム破棄ウィンドウを開くキーボードのキーを指定します。
 * @type select
 * @option None
 * @value -1
 * @option Delete
 * @value 46
 * @option D
 * @value 68
 * @option F
 * @value 70
 * @option G
 * @value 71
 * @option R
 * @value 82
 * @option T
 * @value 84
 * @default 46
 * @parent ItemDiscardKeySetting
 * 
 * @param DiscardGamePadCode
 * @text アイテム破棄ゲームパッドボタン
 * @desc アイテム破棄ウィンドウを開くゲームパッドのボタンを指定します。
 * @type select
 * @option None
 * @value -1
 * @option A(下ボタン)
 * @value 0
 * @option B(右ボタン)
 * @value 1
 * @option X(左ボタン)
 * @value 2
 * @option Y(上ボタン)
 * @value 3
 * @option LB
 * @value 4
 * @option RB
 * @value 5
 * @option LT
 * @value 6
 * @option RT
 * @value 7
 * @option Back
 * @value 8
 * @option Start
 * @value 9
 * @option Left stick push
 * @value 10
 * @option Right stick push
 * @value 11
 * @option Left stick ↑
 * @value 12
 * @option Left stick ↓
 * @value 13
 * @option Left stick ←
 * @value 14
 * @option Left stick →
 * @value 15
 * @option 
 * @value 16
 * @option Right stick ↑
 * @value 21
 * @option Right stick ↓
 * @value 22
 * @option Right stick ←
 * @value 23
 * @option Right stick →
 * @value 24
 * @default 3
 * @min -1
 * @parent ItemDiscardKeySetting
 * 
 * @param DiscardKeyName
 * @text キーシンボル名
 * @desc アイテム破棄操作に使用するキーシンボル名を指定します。未入力の場合は決定キーの長押しで操作します。
 * @type string
 * @default discard
 * @parent ItemDiscardKeySetting
 * 
 */
/*~struct~CommandWindowSetting:ja
 * 
 * @param WindowX
 * @text ウィンドウX座標
 * @desc ウィンドウのX座標
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param WindowY
 * @desc ウィンドウのY座標
 * @text ウィンドウY座標
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param WindowWidth
 * @desc ウィンドウの横幅。
 * @text ウィンドウ横幅
 * @type number
 * @default 0
 * @min 0
 * 
 */
/*~struct~SelectSE:ja
 * 
 * @param name
 * @text SEファイル
 * @desc 再生するSEファイルを指定します。
 * @type file
 * @dir audio/se/
 * 
 * @param volume
 * @text 音量
 * @desc 音量。
 * @type number
 * @default 90
 * 
 * @param pitch
 * @text ピッチ
 * @desc ピッチ。
 * @type number
 * @default 100
 * 
 * @param pan
 * @text 位相
 * @desc 位相。
 * @type number
 * @default 0
 * @max 100
 * @min -100
 * 
 */
var Imported = Imported || {};
Imported.NUUN_Inventory = true;

(() => {
    class Nuun_PluginParams_Inventory {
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

    window.Nuun_PluginParams_Inventory = Nuun_PluginParams_Inventory;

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

    const params = Nuun_PluginParams_Inventory.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunInventoryManager() {
        throw new Error("This is a static class");
    }

    window.NuunInventoryManager = NuunInventoryManager;

    NuunInventoryManager.slotData = null;//itemAtで固有データも取得
    NuunInventoryManager.equipUniqueData = null;//アイテム入手時の固有データ引継ぎ
    NuunInventoryManager.checkEquipSeal = false;
    NuunInventoryManager.equipSwap = false;
    NuunInventoryManager.discardYButtonEnabled = false;

    NuunInventoryManager.getMetaCode = function(object, method) {
        if (!object || !object.meta[method]) return null;
        const meta = object.meta[method];
        if (meta === true) {
            return null;
        }
        if (meta.indexOf('[') >= 0) {
            const log = ($gameSystem.isJapanese() ? "パラメータに[]が含まれています。[]を外して記入して下さい。" : "The parameter contains []. Please remove the [] and enter it.");
            throw ["ParameterError", log];
        }
        return meta;
    };

    NuunInventoryManager.inventoryParams = function(code) {
        switch (code) {
            case 0:
                return params.MaxSlotNum || 0;
            case 1:
                return params.ItemMaxSlotNum || 50;
            case 2:
                return params.ItemMaxNum || 9999;
            case 3:
                return params.NumberDigits || "00";
            case 4:
                return params.ItemNumPrefix || ":";
            case 5:
                return params.ShowInventoryInfo;
            case 6:
                return params.InventorySlotVar;
            case 7:
                return params.SlotNumText;
            case 8:
                return params.ItemDiscardSe;
            case 10:
                return params.DiscardKeyCode;
            case 11:
                return params.DiscardGamePadCode;
            case 12:
                return params.DiscardKeyName;
            case 13:
                return params.ItemDiscardText;
            case 50:
                return params.PartyDefaultMaxWeightCapacity ?? -1;
            case 51:
                return params.WeightText;
            case 53:
                return params.WeightCapacitySwitch;
        }
    };

    NuunInventoryManager.slotItem = function(item) {
        if (!item) return null;
        switch (item.type) {
            case "item":
                return $dataItems[item.itemId];
            case "weapon":
                return $dataWeapons[item.itemId];
            case "armor":
                return $dataArmors[item.itemId];
            default:
                return null;
        }
    };

    NuunInventoryManager.slotTypeItem = function(type, id) {
        switch (type) {
            case "item":
                return $dataItems[id];
            case "weapon":
                return $dataWeapons[id];
            case "armor":
                return $dataArmors[id];
        }
        return null;
    };

    NuunInventoryManager.setEquipUniqueData = function(object) {
        NuunInventoryManager.equipUniqueData = object;
    };

    NuunInventoryManager.getEquipUniqueData = function() {
        return NuunInventoryManager.equipUniqueData;
    };

    NuunInventoryManager.getItemSlotEquipTypeSealed = function(item) {
        return !!item ? item.traits.filter(trait => trait.code === Game_BattlerBase.TRAIT_EQUIP_SEAL).map(trait => trait.dataId) : [];
    };

    NuunInventoryManager.isMaxWeightCapacity = function() {
        return this.inventoryParams(50) >= 0;
    };
    

    PluginManager.registerCommand(pluginName, 'IsAmountSlotItem', args => {
        let item = null;
        if (args.ItemId > 0) {
            item = $dataItems[Number(args.ItemId)];
        } else if (args.WeaponId > 0) {
            item = $dataWeapons[Number(args.WeaponId)];
        } else if (args.ArmorId > 0) {
            item = $dataArmors[Number(args.ArmorId)];
        }
        if (!item) return;
        $gameParty.getItemSlotAvailableAmountSwitch(item, Number(args.Amount), Number(args.SwitchId));
    });

    PluginManager.registerCommand(pluginName, 'AdditionMaxSlotItem', args => {
        $gameParty.setAdditionMaxSlotNum(Number(args.AdditionNum));
    });

    PluginManager.registerCommand(pluginName, 'GainLostItem', args => {
        $gameParty.gainLostItem();
    });

    PluginManager.registerCommand(pluginName, 'GainPartyWeight', args => {
        $gameParty.gainPartyWeight(Number(args.Weight));
    });

    const keyMapper = Input.keyMapper;
    const gamepadMapper = Input.gamepadMapper;
    const keyCode = NuunInventoryManager.inventoryParams(10);
    const gamePad = NuunInventoryManager.inventoryParams(11);

    if (NuunInventoryManager.inventoryParams(12)) {
        if (keyCode >= 0) {
            const symbol = keyMapper[String(keyCode)];
            if (!symbol) {
                keyMapper[String(keyCode)] = NuunInventoryManager.inventoryParams(12);
            }
        }
        if (gamePad >= 0) {
            const symbol = gamepadMapper[String(gamePad)];
            NuunInventoryManager.discardYButtonEnabled = !!symbol;
            if (!symbol) {
                gamepadMapper[String(gamePad)] = NuunInventoryManager.inventoryParams(12);
            }
        }
    }
    

    class Nuun_Inventory {
        constructor() {
            this.itemSlot = [];
            this.weaponSlot = [];
            this.armorSlot = [];
            this.maxSlot = NuunInventoryManager.inventoryParams(0);
            $gameVariables.setValue(NuunInventoryManager.inventoryParams(6), this.maxSlot);
            this.maxWeight = NuunInventoryManager.inventoryParams(50);
            this.totalWeight = 0;
            this.adjustedMaxWeight = NaN;
        }

        getAllSlotNum() {
            return this.itemSlot.length + this.weaponSlot.length + this.armorSlot.length;
        }

        getSlotItemIndex(item) {
            return this.getSlot(item).findIndex(slot => !!slot && item.id === slot.itemId);
        }

        getSlotAllItemIndex(item) {
            return this.getAllSlot().findIndex(slot => !!slot && this.itemType(item) === slot.type && item.id === slot.itemId);
        }

        getSlotItemLastIndex(item) {
            const slot = this.getSlot(item);
            for (let i = slot.length - 1; i >= 0; i--) {
                const slotData = slot[i];
                if (!!slotData && item.id === slotData.itemId) return i;
            }
            return slot.length;
        }

        getSlotItemData(item, slot = this.getSlot(item)) {
            const slotData = NuunInventoryManager.slotData;
            if (!slotData || !slot.includes(slotData) || this.itemType(item) !== slotData.type || item.id !== slotData.itemId) {
                return slot[this.getSlotItemLastIndex(item)];
            }
            return slotData;
        };

        getItemContainer(item) {
            const slot = this.getSlot(item);
            const index = this.getSlotItemIndex(item);
            if (index < 0) return null;
            return slot[index];
        }

        gainSlotItem(item) {
            if (!item) return;
            const slot = this.getSlot(item);
            const num = this.numItems(item);
            const slotNum = this.slotNumItems(item);
            const object = $gameParty.isUniqueItem(item) ? NuunInventoryManager.getEquipUniqueData() : null;//固有アイテムは1スロットに1つしか格納できない
            let remaining = num - slotNum;
            if (remaining > 0) {
                for (const container of slot) {
                    if (container.itemId !== item.id) continue;
                    const capacity = Math.max(0, container.getSlotMaxNum() - container.num);
                    const addAmount = Math.min(remaining, capacity);
                    container.setItemSlotNum(container.num + addAmount);
                    remaining -= addAmount;
                    if (remaining <= 0) break;
                }
                let index = this.getSlotItemLastIndex(item);
                index = index < slot.length ? index + 1 : slot.length;
                const maxSlotNum = this.maxSlotNum();
                while (remaining > 0 && this.getAllSlotNum() < maxSlotNum) {//スロットを追加できる場合
                    const container = object ? Object.assign(Object.create(Object.getPrototypeOf(object)), object) : this.setSlotItemdata(item, 0);
                    const addAmount = Math.min(remaining, container.getSlotMaxNum());
                    container.setItemSlotNum(addAmount);
                    slot.splice(index++, 0, container);
                    remaining -= addAmount;
                }
                const slotItemNum = this.slotNumItems(item);
                if (num > slotItemNum) {
                    $gameParty.addLostItem(item, this.itemType(item), object, num - slotItemNum, true);
                }
                this.refreshSlot(slot, item);
            }
        }

        loseSlotItem(item) {
            if (!item) return;
            const slot = this.getSlot(item);
            const num = this.numItems(item);
            const slotData = this.getSlotItemData(item, slot);
            let remaining = this.slotNumItems(item) - num;
            if (remaining <= 0) return;
            if (slotData && this.itemType(item) === slotData.type && item.id === slotData.itemId) {
                const index = slot.findIndex(container =>
                    container.itemId === item.id && container.index === slotData.index
                );
                if (index >= 0) {
                    const container = slot[index];
                    const removeAmount = Math.min(remaining, container.num);
                    container.setItemSlotNum(container.num - removeAmount);
                    remaining -= removeAmount;
                    if (container.num <= 0) {
                        slot.splice(index, 1);
                    }
                }
            }
            for (let i = slot.length - 1; i >= 0 && remaining > 0; i--) {
                const container = slot[i];
                if (container.itemId !== item.id) continue;
                const removeAmount = Math.min(remaining, container.num);
                container.setItemSlotNum(container.num - removeAmount);
                remaining -= removeAmount;
                if (container.num <= 0) {
                    slot.splice(i, 1);
                }
            }
            this.refreshSlot(slot, item);
        }

        refreshSlot(slot, item) {
            let index = 0;
            for (const container of slot) {
                if (container.itemId === item.id) {
                    container.index = index++;
                }
            }
            this.setTotalWeight();
        }

        getSlot(item) {
            if (!item) {
                return [];
            } else if ($dataItems[item.id] === item) {
                return this.inventoryItems();
            } else if ($dataWeapons[item.id] === item) {
                return this.inventoryWeapons();
            } else if ($dataArmors[item.id] === item) {
                return this.inventoryArmors();
            } else {
                return [];
            }
        }

        getAllSlot() {
            const list = [...this.inventoryItems()];
            Array.prototype.push.apply(list, this.inventoryWeapons());
            Array.prototype.push.apply(list, this.inventoryArmors());
            return list;
        }

        inventoryEquips() {
            const list = [...this.inventoryWeapons()];
            Array.prototype.push.apply(list, this.inventoryArmors());
            return list;
        }

        inventoryItems() {
            return this.itemSlot || [];
        }

        inventoryWeapons() {
            return this.weaponSlot || [];
        }

        inventoryArmors() {
            return this.armorSlot || [];
        }

        additionMaxSlotNum(num) {
            this.maxSlot = Math.max(1, this.maxSlot + num); 
            $gameVariables.setValue(NuunInventoryManager.inventoryParams(6), this.maxSlot);
        }

        changeMaxSlotNum(num) {
            this.maxSlot = Math.max(0, num);
        }

        maxSlotNum() {
            return (this.maxSlot || Infinity) + (NuunInventoryManager.equipSwap ? 1 : 0);
        }

        numItems(item) {
            return $gameParty.numItems(item);
        }

        maxItems(item) {
            return $gameParty.maxItems(item);
        }

        maxSlotItems(item) {
            return $gameParty.maxSlotItems(item);
        }

        slotNumItems(item) {
            return this.getSlot(item).filter(slot => item.id === slot.itemId).reduce((r, slot) => {
                return r + slot.num;
            }, 0);
        }

        setSlotItemdata(item, index) {
            const container = new Nuun_ItemSlot();
            container.setup(item, this.itemType(item), index);
            return container;
        }

        setEquipItemdata(itemId, type) {
            const item = NuunInventoryManager.slotTypeItem(type, itemId);
            if (!item) return;
            const container = new Nuun_ItemSlot();
            container.setup(item, type, 0);
            return container;
        }

        getItemSlotAvailableAmountSwitch(item, amount, switchId) {
            $gameSwitches.setValue(switchId, false);
            if (!item || amount < 0) return;
            const slot = this.getSlot(item);
            const maxSlotNum = this.getAllSlotNum();
            const maxSlot = this.maxSlotNum();
            const slotMax = $gameParty.maxSlotItems(item);
            const remainingSlot = Math.max(0, maxSlot - maxSlotNum);
            const remainingAmount = slot.reduce((r, container) => {
                if (container.itemId !== item.id) return r;
                return r + Math.max(0, slotMax - container.num);
            }, 0);
            const remainingItems = Math.max(0, $gameParty.maxItems(item) - $gameParty.numItems(item));
            const maxAmount = Math.min(((remainingSlot * slotMax) || 0) + remainingAmount, remainingItems);
            $gameSwitches.setValue(switchId, amount > maxAmount);
        }

        getItemSlotAvailableAmount(item, amount) {
            if (!item || amount < 0) return 0;
            const slot = this.getSlot(item);
            const maxSlotNum = this.getAllSlotNum();
            const maxSlot = this.maxSlotNum();
            const slotMax = $gameParty.maxSlotItems(item);
            const remainingSlot = Math.max(0, maxSlot - maxSlotNum);
            const remainingAmount = slot.reduce((r, container) => {
                if (container.itemId !== item.id) return r;
                return r + Math.max(0, slotMax - container.num);
            }, 0);
            const remainingItems = Math.max(0, $gameParty.maxItems(item) - $gameParty.numItems(item));
            const maxAmount = Math.min(((remainingSlot * slotMax) || 0) + remainingAmount, remainingItems);
            return Math.min(maxAmount, amount);
        }

        itemType(item) {
            if ($dataItems[item.id] === item) {
                return "item";
            } else if ($dataWeapons[item.id] === item) {
                return "weapon";
            } else if ($dataArmors[item.id] === item) {
                return "armor";
            } else {
                return "";
            }
        }

        setTotalWeight() {
            if (NuunInventoryManager.isMaxWeightCapacity()) {
                this.totalWeight = this.getAllSlotWeight();
                this.weightOverSwitch();
            }
        }

        weightOverSwitch() {
            const switchId = NuunInventoryManager.inventoryParams(53);
            if (switchId > 0) {
                $gameSwitches.setValue(switchId, this.isOverWeight());
            }
        }

        getMaxWeight() {
            return this.maxWeight ?? NuunInventoryManager.inventoryParams(50);
        }

        getAllSlotWeight() {
            return Math.round(this.getAllSlot().reduce((r, slot) => r + slot.getSlotWeight(), 0) * 10) / 10;
        }

        isOverWeight() {
            if (!NuunInventoryManager.isMaxWeightCapacity()) return false;
            const maxWeight = this.getAdjustedMaxWeight();
            return this.getTotalWeight() > maxWeight;
        }

        getTotalWeight() {
            if (this.totalWeight === undefined) this.setTotalWeight();
            return this.totalWeight;
        }

        overWeightMoveSpeedRate() {
            if (!NuunInventoryManager.isMaxWeightCapacity()) return 1.0;
            const maxWeight = this.getAdjustedMaxWeight();
            const weight = this.getTotalWeight();
            return weight > maxWeight ? maxWeight / weight : 1.0;
        }

        gainPartyWeight(num) {
            if (!NuunInventoryManager.isMaxWeightCapacity()) return;
            this.maxWeight = Math.max(0, this.getMaxWeight() + num);
            this.weightOverSwitch();
        }

        getAdjustedMaxWeight() {
            return this.getMaxWeight();
        }

    };

    window.Nuun_Inventory = Nuun_Inventory;

    function Nuun_ItemSlot() {
        this.initialize(...arguments);
    }

    Nuun_ItemSlot.prototype.initialize = function() {
        this.index = 0;
        this.itemId = 0;
        this.maxSlotNum = 1;
        this.num = 0;
        this.type = "";
        this.useItemCount = 0;
    };

    Nuun_ItemSlot.prototype.setup = function(item, type, index) {
        this.index = index;
        this.itemId = item.id;
        this.type = type;
        if (type === "item" && Imported.NUUN_ItemUseCount && !!item.meta.ItemUseCount) {
            this.useItemCount = NuunItemUseCountManager.getInitItemUseCount(item);
        }
    };

    Nuun_ItemSlot.prototype.getSlotMaxNum = function() {
        return $gameParty.maxSlotItems(NuunInventoryManager.slotTypeItem(this.type, this.itemId));//武器、防具はすべて固有所持
    };

    Nuun_ItemSlot.prototype.setUseItemCount = function(count) {
        this.useItemCount = count;
    };

    Nuun_ItemSlot.prototype.getUseItemCount = function() {
        return this.useItemCount;
    };

    Nuun_ItemSlot.prototype.updateUseItemCount = function() {
        this.useItemCount--;
    };

    Nuun_ItemSlot.prototype.setItemSlotNum = function(num) {
        this.num = num;
    };

    Nuun_ItemSlot.prototype.isUniqueItem = function() {
        return this.getSlotMaxNum() === 1;
    };

    Nuun_ItemSlot.prototype.getWeight = function() {
        const item = NuunInventoryManager.slotItem(this);
        return !!item && item.meta.ItemWeight ? (Number(NuunInventoryManager.getMetaCode(item, "ItemWeight")) || 0) : 0;
    };

    Nuun_ItemSlot.prototype.getSlotWeight = function() {
        return Math.round((this.getWeight() * this.num) * 10) / 10;
    };

    window.Nuun_ItemSlot = Nuun_ItemSlot;


    Input.isGamePadDiscardTriggered = function() {
        return NuunInventoryManager.discardYButtonEnabled && Input._latestButton === "menu" && Input._pressedTime === 0;
    };


    const _Game_Item_setEquip = Game_Item.prototype.setEquip;
    Game_Item.prototype.setEquip = function(isWeapon, itemId) {
        _Game_Item_setEquip.apply(this, arguments);
        this.initUniqueData();
    };

    Game_Item.prototype.initUniqueData = function() {
        this._uniqueData = $gameParty.setEquipItemdata(this._itemId, this._dataClass);
    };

    const _Game_Item_setObject = Game_Item.prototype.setObject;
    Game_Item.prototype.setObject = function(item) {
        _Game_Item_setObject.apply(this, arguments);
        this.setUniqueObject(item);
    };

    Game_Item.prototype.isUniqueObject = function() {
        switch (this._dataClass) {
            case "item":
            case "weapon":
            case "armor":
                return true;
            default:
                return false;
        };
    };

    Game_Item.prototype.setUniqueObject = function(item) {
        if (this.isUniqueObject()) {
            const slotData = NuunInventoryManager.slotData;
            if (slotData && NuunInventoryManager.slotItem(slotData) === item) {
                this._uniqueData = slotData;
            } else {
                this.initUniqueData();
            }
        } else {
            this._uniqueData = null;
        }
    };

    Game_Item.prototype.getUniqueObject = function() {
        return this._uniqueData;
    };

    const _Game_Actor_changeEquip = Game_Actor.prototype.changeEquip;
    Game_Actor.prototype.changeEquip = function(slotId, item) {
        // 装備交換時は一時的に最大スロット数を1つ増やす
        NuunInventoryManager.equipSwap = !!item;
        NuunInventoryManager.setEquipUniqueData(this._equips[slotId]?.getUniqueObject());
        try {
            _Game_Actor_changeEquip.apply(this, arguments);
        } finally {
            NuunInventoryManager.equipSwap = false;
            NuunInventoryManager.setEquipUniqueData(null);
        }
    };

    const _Game_Actor_changeEquipById = Game_Actor.prototype.changeEquipById;
    Game_Actor.prototype.changeEquipById = function(etypeId, itemId) {
        const slotId = etypeId - 1;
        const item = this.equipSlots()[slotId] === 1 ? $dataWeapons[itemId] : $dataArmors[itemId];
        NuunInventoryManager.slotData = null;
        if (item) {
            NuunInventoryManager.slotData = $gameParty._inventory.getSlotItemData(item);
        }
        try {
            _Game_Actor_changeEquipById.apply(this, arguments);
        } finally {
            NuunInventoryManager.slotData = null;
        }
    };

    Game_Actor.prototype.bestEquipItem = function(slotId) {//再定義
        const etypeId = this.equipSlots()[slotId];//
        const items = $gameParty.getEquipsSlot().filter(equip => {
            const item = NuunInventoryManager.slotItem(equip);
            return item.etypeId === etypeId && this.canEquip(item);
        });
        let bestItem = null;
        let bestSlot = null;
        let bestPerformance = -1000;
        for (let i = 0; i < items.length; i++) {
            const equip = items[i];
            const item = NuunInventoryManager.slotItem(equip);
            const performance = this.calcEquipItemPerformance(item);
            if (performance > bestPerformance) {
                bestPerformance = performance;
                bestItem = item;
                bestSlot = equip;
            }
        }
        NuunInventoryManager.slotData = bestSlot;
        return bestItem;
    };

    Game_Actor.prototype.releaseUnequippableItems = function(forcing) {//再定義
        for (;;) {
            const slots = this.equipSlots();
            const equips = this._equips;
            let changed = false;
            for (let i = 0; i < equips.length; i++) {
                const equip = equips[i];
                const item = equip.object();
                if (item && (!this.canEquip(item) || item.etypeId !== slots[i])) {
                    if (!forcing) {
                        NuunInventoryManager.checkEquipSeal = true;
                        NuunInventoryManager.setEquipUniqueData(equip.getUniqueObject());
                        try {
                            this.tradeItemWithParty(null, item);
                        } finally {
                            NuunInventoryManager.checkEquipSeal = false;
                            NuunInventoryManager.setEquipUniqueData(null);
                        }
                    }
                    equip.setObject(null);
                    changed = true;
                }
            }
            if (!changed) {
                break;
            }
        }
    };

    const _Game_Actor_tradeItemWithParty = Game_Actor.prototype.tradeItemWithParty;
    Game_Actor.prototype.tradeItemWithParty = function(newItem, oldItem) {
        if (!NuunInventoryManager.checkEquipSeal && this.isItemSlotSealed(newItem, oldItem)) {
            return false;
        }
        return _Game_Actor_tradeItemWithParty.apply(this, arguments);
    };

    Game_Actor.prototype.getReleaseEquipUniqueData = function(item) {
        if (!item) return null;
        const slots = this.equipSlots();
        const equip = this._equips.find((equip, i) => equip.object() === item && (!this.canEquip(item) || item.etypeId !== slots[i]));
        return equip?.getUniqueObject() ?? null;
    };

    Game_Actor.prototype.isItemSlotSealed = function(newItem, oldItem) {
        const sealedTypes = NuunInventoryManager.getItemSlotEquipTypeSealed(newItem);
        const itemCounts = new Map();
        let num = oldItem ? 1 : 0;
        if (oldItem && $gameParty.getItemSlotAvailableAmount(oldItem, 1) < 1) return true;
        const equips = this.equips();
        if (oldItem) {
            itemCounts.set(oldItem, 1);
            const index = equips.indexOf(oldItem);
            if (index >= 0) equips.splice(index, 1);
        }
        for (const equip of equips.filter(equip => equip && sealedTypes.includes(equip.etypeId))) {
            num++;//封印アイテムが見つかれば加算
            const count = (itemCounts.get(equip) || 0) + 1;
            itemCounts.set(equip, count);
            if ($gameParty.getItemSlotAvailableAmount(equip, count) < count) return true;//武器、防具はすべて固有アイテムのため
        }
        const remainingSlot = $gameParty.getMaxSlotNum() - $gameParty.getSlotNum();
        return num > remainingSlot;
    };


    Game_Party.prototype.partyWeightCapacity = function() {
        return this._inventory.getMaxWeight();
    };

    const _Game_Party_initAllItems = Game_Party.prototype.initAllItems;
    Game_Party.prototype.initAllItems = function() {
        _Game_Party_initAllItems.apply(this, arguments);
        this._inventory = new Nuun_Inventory();
        this._lostItem = [];
    };

    const _Game_Party_gainItem = Game_Party.prototype.gainItem;
    Game_Party.prototype.gainItem = function(item, amount, includeEquip) {
        amount = this.getItemAvailableAmount(item, amount);
        _Game_Party_gainItem.call(this, item, amount, includeEquip);
        if (amount > 0) {
            this._inventory.gainSlotItem(item);
        } else if (amount < 0) {
            this._inventory.loseSlotItem(item);
        }
        NuunInventoryManager.setEquipUniqueData(null);
    };

    Game_Party.prototype.getItemAvailableAmount = function(item, amount) {
        if (!item || amount < 0) return amount;
        const num = this.numItems(item);
        const maxNum = this.maxItems(item);
        const gainNum = Math.max(0, maxNum - num) - amount;
        if (gainNum < 0) {
            const slotData = NuunInventoryManager.getEquipUniqueData();
            this.addLostItem(item, this._inventory.itemType(item), slotData, -gainNum);
            amount += gainNum;
        }
        return Math.max(0, amount);
    };

    Game_Party.prototype.items = function() {
        return this._inventory.inventoryItems().map(item => $dataItems[item.itemId]);
    };

    Game_Party.prototype.weapons = function() {
        return this._inventory.inventoryWeapons().map(item => $dataWeapons[item.itemId]);
    };

    Game_Party.prototype.armors = function() {
        return this._inventory.inventoryArmors().map(item => $dataArmors[item.itemId]);
    };

    const _Game_Party_setupBattleTestItems = Game_Party.prototype.setupBattleTestItems;
    Game_Party.prototype.setupBattleTestItems = function() {
        NuunInventoryManager.isTestSetItem = true;
        try {
            _Game_Party_setupBattleTestItems.apply(this, arguments);
        } finally {
            NuunInventoryManager.isTestSetItem = false;
        }
    };

    Game_Party.prototype.maxItems = function(item) {
        const max = item.meta.MaxItems ? Number(NuunInventoryManager.getMetaCode(item, "MaxItems")) : NuunInventoryManager.inventoryParams(2);
        return NuunInventoryManager.isTestSetItem ? Math.min(max, this.maxSlotItems(item)) : max;
    };

    Game_Party.prototype.getAllSlot = function() {
        return this._inventory.getAllSlot();
    };

    Game_Party.prototype.getMaxSlotNum = function() {
        return this._inventory.maxSlotNum();
    };

    Game_Party.prototype.getSlotNum = function() {
        return this._inventory.getAllSlotNum();
    };

    Game_Party.prototype.getEquipsSlot = function() {
        return this._inventory.inventoryEquips();
    };

    Game_Party.prototype.maxSlotItems = function(item) {
        if (this.isUniqueSlotItem(item)) return 1;
        return item.meta.MaxSlotItems ? Math.max(1, Number(NuunInventoryManager.getMetaCode(item, "MaxSlotItems"))) : NuunInventoryManager.inventoryParams(1);
    };

    Game_Party.prototype.isUniqueSlotItem = function(item) {
        if ($dataItems[item.id] !== item) return true;
        if (item.meta.ItemUseCount) return true;
        return false;
    };

    Game_Party.prototype.setAdditionMaxSlotNum = function(num) {
        this._inventory.additionMaxSlotNum(num);
    };

    Game_Party.prototype.changeMaxSlotNum = function(num) {
        this._inventory.changeMaxSlotNum(num);
    };

    Game_Party.prototype.slotNumItems = function(item) {
        return this._inventory.slotNumItems(item);
    };

    Game_Party.prototype.setSlotItemdata = function(item, index) {
        if (!item) return null;
        return this._inventory.setSlotItemdata(item, index);
    };

    Game_Party.prototype.setEquipItemdata = function(itemId, type) {
        return this._inventory.setEquipItemdata(itemId, type);
    };

    Game_Party.prototype.getItemSlotAvailableAmountSwitch = function(item, amount, switchId) {
        return this._inventory.getItemSlotAvailableAmountSwitch(item, amount, switchId);
    };

    Game_Party.prototype.getItemSlotAvailableAmount = function(item, amount) {
        return this._inventory.getItemSlotAvailableAmount(item, amount);
    };

    Game_Party.prototype.isUniqueItem = function(item) {
        return this.maxSlotItems(item) === 1;
    };

    Game_Party.prototype.addLostItem = function(item, type, slotData, amount, mode) {//固有アイテム以外はまとめて管理
        if (!item) return;
        if (!item.meta.NoLostItem) {
            if (!this._lostItem) {
                this._lostItem = [];
            }
            const lostItem = this.findLostItem(item, type);
            if (!!lostItem) {
                lostItem.num = (lostItem.num || 0) + amount;
            } else {
                const isUnique = this.isUniqueItem(item);
                const maxCount = isUnique ? amount : 1;
                const num = isUnique ? 1 : amount;
                for (let i = 0; i < maxCount; i++) {
                    const data = {};
                    data.id = item.id;
                    data.object = isUnique ? (slotData ? Object.assign(Object.create(Object.getPrototypeOf(slotData)), slotData) : this.setSlotItemdata(item, i)) : null;
                    data.type = type;
                    data.num = num;
                    this._lostItem.push(data);
                }
            }
        }
        if (mode) {
            this.syncItemCountWithSlots(item);
        }
    };

    Game_Party.prototype.syncItemCountWithSlots = function(item) {
        const container = this.itemContainer(item);
        if (container) {
            container[item.id] = this._inventory.slotNumItems(item);
        }
    };

    Game_Party.prototype.findLostItem = function(item, type) {
        return this._lostItem.find(data => data.id === item.id && data.type === type && !data.object);
    };

    Game_Party.prototype.gainLostItem = function() {
        const lostItem = this._lostItem.splice(0);
        while (lostItem.length > 0) {
            const data = lostItem.shift();
            const item = NuunInventoryManager.slotTypeItem(data.type, data.id);
            if (!!item) {
                if (!!data.object) {
                    NuunInventoryManager.setEquipUniqueData(data.object);
                }
                this.gainItem(item, data.num);
            }
        }
        NuunInventoryManager.setEquipUniqueData(null);
    };

    Game_Party.prototype.maxDiscardNumberItem = function(item) {
        return this.isUniqueItem(item) ? this.maxSlotItems(item) : $gameParty.slotNumItems(item);
    };

    Game_Party.prototype.isOverWeight = function() {
        return this._inventory.isOverWeight();
    };

    Game_Party.prototype.overWeightMoveSpeedRate = function() {
        return this._inventory.overWeightMoveSpeedRate();
    };

    Game_Party.prototype.getInventoryMaxWeight = function() {
        return this._inventory.getAdjustedMaxWeight();
    };

    Game_Party.prototype.getInventoryAllSlotWeight = function() {
        return this._inventory.getTotalWeight();
    };

    Game_Party.prototype.setTotalWeight = function() {
        NuunInventoryManager.refreshPartyWeightCapacity = true;
        return this._inventory.setTotalWeight();
    };

    Game_Party.prototype.gainPartyWeight = function(num) {
        return this._inventory.gainPartyWeight(num);
    };


    const _Game_Player_isDashing = Game_Player.prototype.isDashing;
    Game_Player.prototype.isDashing = function() {
        return _Game_Player_isDashing.apply(this, arguments) && !$gameParty.isOverWeight();
    };

    if (Game_Player.prototype.distancePerFrame == Game_CharacterBase.prototype.distancePerFrame) {
        Game_Player.prototype.distancePerFrame = function() {
            return Game_CharacterBase.prototype.distancePerFrame.apply(this, arguments);
        };
    }

    const _Game_Player_distancePerFrame = Game_Player.prototype.distancePerFrame;
    Game_Player.prototype.distancePerFrame = function() {
        return _Game_Player_distancePerFrame.apply(this, arguments) * (this.isMoveRouteForcing() ? 1.0 : $gameParty.overWeightMoveSpeedRate());
    };

    const _Game_Player_canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() {
        return _Game_Player_canMove.apply(this, arguments) && $gameParty.overWeightMoveSpeedRate() > 0;
    };


    const _Scene_Item_create = Scene_Item.prototype.create;
    Scene_Item.prototype.create = function() {
        _Scene_Item_create.apply(this, arguments);
        this.createDiscardItemWindow();
    };

    const _Scene_Item_createItemWindow = Scene_Item.prototype.createItemWindow;
    Scene_Item.prototype.createItemWindow = function() {
        _Scene_Item_createItemWindow.apply(this, arguments);
        this._itemWindow.setHandler(NuunInventoryManager.inventoryParams(12) || "discard", this.onDiscardOk.bind(this));
        this.createInventoryInfoWindow();
    };

    const _Scene_Item_itemWindowRect = Scene_Item.prototype.itemWindowRect;
    Scene_Item.prototype.itemWindowRect = function() {
        const rect = _Scene_Item_itemWindowRect.apply(this, arguments);
        if (!NuunInventoryManager.inventoryParams(5)) {
            return rect;
        }
        rect.height -= this.calcWindowHeight(1, true);
        return rect;
    };

    Scene_Item.prototype.createInventoryInfoWindow = function() {
        if (!NuunInventoryManager.inventoryParams(5)) return;
        const rect = this.inventoryInfoWindowRect();
        this._inventoryInfoWindow = new Window_InventoryInfo(rect);
        this.addWindow(this._inventoryInfoWindow);
        this.setWindowOpacity("inventoryInfoWindowTransparent", this._inventoryInfoWindow);
    };

    Scene_Item.prototype.inventoryInfoWindowRect = function() {
        const wy = this._itemWindow.y + this._itemWindow.height;
        const wh = this.calcWindowHeight(1, true);
        const ww = this._itemWindow.width;
        const wx = this._itemWindow.x;
        return new Rectangle(wx, wy, ww, wh);
    };

    Scene_Item.prototype.createDiscardItemWindow = function() {
        const rect = this.discardItemWindowRect();
        this._discardItemWindow = new Window_DiscardItem(rect);
        this._discardItemWindow.setHandler("ok", this.onDiscardItemOk.bind(this));
        this._discardItemWindow.setHandler("cancel", this.cancelDiscardItem.bind(this));
        this.addWindow(this._discardItemWindow);
        this.setWindowOpacity("discardItemWindowTransparent", this._discardItemWindow);
    };

    Scene_Item.prototype.discardItemWindowRect = function() {
        const wh = this.calcWindowHeight(3, true);
        const wy = Math.floor(Graphics.boxHeight / 2) - Math.floor(wh / 2);
        const ww = 520;
        const wx = Math.floor(Graphics.boxWidth / 2) - Math.floor(ww / 2);
        return new Rectangle(wx, wy, Math.min(Graphics.boxWidth - wx, ww), wh);
    };

    Scene_Item.prototype.getInventoryWindowData = function(method) {
        return params[method];
    };

    Scene_Item.prototype.setWindowOpacity = function(method, _window) {
        if (params[method]) {
            _window.opacity = 0;
        }
    };

    Scene_Item.prototype.onDiscardOk = function() {
        const item = this._itemWindow.item();
        if (this.isCannotDiscardItem(item)) {
            this._itemWindow.activate();
            return;
        };
        this._itemWindow.deactivate();
        this._discardItemWindow.show();
        this._discardItemWindow.open();
        this._discardItemWindow.setup(this._itemWindow.item());
        this._discardItemWindow.activate();
    };

    Scene_Item.prototype.onDiscardItemOk = function() {
        const item = this._itemWindow.item();
        this._itemWindow.activate();
        this._discardItemWindow.deactivate();
        this._discardItemWindow.close();
        this.itemDiscard();
        this._itemWindow.refresh();
        this._inventoryInfoWindow?.refresh();
    };

    Scene_Item.prototype.cancelDiscardItem = function() {
        this._discardItemWindow.deactivate();
        this._discardItemWindow.close();
        this._itemWindow.activate();
    };

    Scene_Item.prototype.isCannotDiscardItem = function(item) {
        if (!item) return true;
        if ($dataItems[item.id] === item && item.itypeId === 2) return true;
        return item.meta.CannotDiscardItem;
    };

    Scene_Item.prototype.itemDiscard = function() {
        const discardNum = this._discardItemWindow.number();
        if (discardNum === 0) return;
        $gameParty.loseItem(this._itemWindow.item(), discardNum);
        this.playDiscardSe();
    };

    const _Scene_Item_useItem = Scene_Item.prototype.useItem;
    Scene_Item.prototype.useItem = function() {
        _Scene_Item_useItem.apply(this, arguments);
        this._inventoryInfoWindow?.refresh();
    };

    Scene_Item.prototype.playDiscardSe = function() {
        const se = NuunInventoryManager.inventoryParams(8);
        if (!se || !se.name) return;
        AudioManager.playSe(se);
    };


    Scene_Equip.prototype.executeEquipChange = function() {
        const actor = this.actor();
        const slotId = this._slotWindow.index();
        const item = this._itemWindow.item();
        actor.changeEquip(slotId, item);
    };


    const _Window_ItemList_initialize = Window_ItemList.prototype.initialize;
    Window_ItemList.prototype.initialize = function(rect) {
        _Window_ItemList_initialize.apply(this, arguments);
        this._slotItem = null;
    };

    Window_ItemList.prototype.makeItemList = function() {//再定義
        this.setSlotItemdata();
        this._data = this._slotData.map(item => NuunInventoryManager.slotItem(item));
        if (this.includes(null)) {
            this._data.push(null);
        }
    };

    Window_ItemList.prototype.setSlotItemdata = function() {
        this._slotData = $gameParty.getAllSlot().filter(item => this.includes(NuunInventoryManager.slotItem(item)));
    };

    const _Window_ItemList_itemAt = Window_ItemList.prototype.itemAt;
    Window_ItemList.prototype.itemAt = function(index) {
        const data = _Window_ItemList_itemAt.apply(this, arguments);
        this._slotItem = this._slotData?.[index] || null;
        NuunInventoryManager.slotData = this._slotItem;
        return data;
    };

    Window_ItemList.prototype.drawItemNumber = function(item, x, y, width) {
        const slotData = NuunInventoryManager.slotData;
        if (this.needsSlotItemNumber(item, slotData)) {
            this.drawText(NuunInventoryManager.inventoryParams(4), x, y, width - this.numberWidth(), "right");
            this.drawText(slotData.num, x, y, width, "right");
        }
    };

    Window_ItemList.prototype.slotItem = function() {
        return this.slotItemAt(this.index());
    };

    Window_ItemList.prototype.slotItemAt = function(index) {
        return this._slotData && index >= 0 ? this._slotData[index] : null;
    };

    Window_ItemList.prototype.needsSlotItemNumber = function(item, slotData) {
        if (!slotData || slotData.type !== "item" || slotData.getSlotMaxNum() === 1) return false;
        return this.needsNumber();
    };

    Window_ItemList.prototype.numberWidth = function() {//再定義
        return this.textWidth(NuunInventoryManager.inventoryParams(3));
    };

    Window_ItemList.prototype.processHandling = function() {
        if (this.isOpenAndActive()) {
            const symbol = NuunInventoryManager.inventoryParams(12);
            if (!this._longPressedTriggered && !!symbol && this.isHandled(symbol)) {
                if (Input.isTriggered(symbol) || Input.isGamePadDiscardTriggered()) {
                    this.discardHandler(symbol);
                    return;
                }
            } else if (!!this._longPressedTriggered || !symbol) {
                if (this.isHandled(symbol || "discard") && this.isOkEnabled() && this.isOkPressedTriggered()) {
                    if (!this._longPressedTriggered) {
                        this._longPressedTriggered = this.isOkTriggered();
                    }
                    if (this.isDiscardTriggered()) {
                        this._longPressedTriggered = false;
                        this.discardHandler(symbol || "discard");
                        return;
                    }
                    return;
                }
            }
            if (this._longPressedTriggered) {
                this._longPressedTriggered = false;
                return this.processOk();
            }
        }
        Window_Selectable.prototype.processHandling.apply(this, arguments);
    };

    Window_ItemList.prototype.discardHandler = function(symbol) {
        this.updateInputData();
        this.callHandler(symbol);
        this.playOkSound();
    };

    Window_ItemList.prototype.processTouch = function() {
        if (this.isHandled(NuunInventoryManager.inventoryParams(12) || "discard") && this.isOpenAndActive()) {
            if (TouchInput.isTriggered()) {
                this._longTouchTriggered = false;
            }
            if (TouchInput.isPressed()) {
                if (TouchInput.isLongPressed()) {
                    this._longTouchTriggered = true;
                }
            }
        }
        Window_Selectable.prototype.processTouch.apply(this, arguments);
    };

    Window_ItemList.prototype.onTouchOk = function() {
        if (this._longTouchTriggered) {
            this._longTouchTriggered = false;
            return this.onLongTouchOk();
        }
        Window_Selectable.prototype.onTouchOk.apply(this, arguments);
    };

    Window_ItemList.prototype.onLongTouchOk = function() {
        const symbol = NuunInventoryManager.inventoryParams(12) || "discard";
        if (!this.isHandled(symbol)) return;
        if (this.isTouchOkEnabled()) {
            const hitIndex = this.hitIndex();
            if (this._cursorFixed) {
                if (hitIndex === this.index()) {
                    this.discardHandler(symbol);
                }
            } else if (hitIndex >= 0) {
                this.discardHandler(symbol);
            }
        }
    };

    Window_ItemList.prototype.isOkPressedTriggered = function() {
        return Input.isPressed("ok");
    };

    Window_ItemList.prototype.isDiscardTriggered = function() {
        return Input.isPressed("ok") && Input.isLongPressed("ok");
    };


    function Window_InventoryInfo() {
        this.initialize(...arguments);
    }
    
    Window_InventoryInfo.prototype = Object.create(Window_StatusBase.prototype);
    Window_InventoryInfo.prototype.constructor = Window_InventoryInfo;

    window.Window_InventoryInfo = Window_InventoryInfo;
    
    Window_InventoryInfo.prototype.initialize = function(rect) {
        Window_StatusBase.prototype.initialize.call(this, rect);
        this._item = null;
        this.refresh();
    };

    Window_InventoryInfo.prototype.refresh = function() {
        this.contents.clear();
        const item = this._item;
        const rect = this.itemRect(0);
        const padding = this.itemPadding();
        this.drawItemSlot(rect.x, rect.y, 268);
        if (NuunInventoryManager.isMaxWeightCapacity()) {
            this.drawWeight(rect.x + 268 + padding * 2,rect.y, 268);
        }
        if (!item) return;
        
    };

    Window_InventoryInfo.prototype.drawItemSlot = function(x, y, width) {
        const name = NuunInventoryManager.inventoryParams(7);
        this.changeTextColor(ColorManager.systemColor());
        this.drawText(name, x, y, width);
        this.resetTextColor();
        const max = $gameParty.getMaxSlotNum();
        const num = $gameParty.getSlotNum();
        const text = max === Infinity ? num : `${num} / ${max}`;
        const textWidth = this.textWidth(name) + this.itemPadding();
        this.drawText(text, x + textWidth, y, width - textWidth, "right");
    };

    Window_InventoryInfo.prototype.drawWeight = function(x, y, width) {
        const name = NuunInventoryManager.inventoryParams(51);
        this.changeTextColor(ColorManager.systemColor());
        this.drawText(name, x, y, width);
        this.resetTextColor();
        const max = $gameParty.getInventoryMaxWeight();
        const weight = $gameParty.getInventoryAllSlotWeight();
        const text = `${weight} / ${max}`;
        const textWidth = this.textWidth(name) + this.itemPadding();
        this.drawText(text, x + textWidth, y, width - textWidth, "right");
    };


    function Window_DiscardItem() {
        this.initialize(...arguments);
    }

    Window_DiscardItem.prototype = Object.create(Window_Selectable.prototype);
    Window_DiscardItem.prototype.constructor = Window_DiscardItem;

    Window_DiscardItem.prototype.initialize = function(rect) {
        Window_Selectable.prototype.initialize.call(this, rect);
        this._number = 0;
        this._maxDigits = 10;
        this.openness = 0;
        this.createButtons();
        this.deactivate();
        this._canRepeat = false;
    };

    Window_DiscardItem.prototype.setup = function(item) {
        this._item = item;
        this._slotData = NuunInventoryManager.slotData;
        this._max = $gameParty.maxDiscardNumberItem(item);
        this._number = 1;
        this.placeButtons();
        this.refresh();
    };

    Window_DiscardItem.prototype.isScrollEnabled = function() {
        return false;
    };

    Window_DiscardItem.prototype.number = function() {
        return this._number;
    };

    Window_DiscardItem.prototype.createButtons = function() {
        this._buttons = [];
        if (ConfigManager.touchUI) {
            for (const type of ["down2", "down", "up", "up2", "pageup", "pagedown", "ok"]) {
                const button = new Sprite_Button(type);
                this._buttons.push(button);
                this.addInnerChild(button);
            }
            this._buttons[0].setClickHandler(this.onButtonDown2.bind(this));
            this._buttons[1].setClickHandler(this.onButtonDown.bind(this));
            this._buttons[2].setClickHandler(this.onButtonUp.bind(this));
            this._buttons[3].setClickHandler(this.onButtonUp2.bind(this));
            this._buttons[4].setClickHandler(this.onButtonPageup.bind(this));
            this._buttons[5].setClickHandler(this.onButtonPagedown.bind(this));
            this._buttons[6].setClickHandler(this.onButtonOk.bind(this));
        }
    };

    Window_DiscardItem.prototype.placeButtons = function() {
        const sp = this.buttonSpacing();
        const totalWidth = this.totalButtonWidth();
        let x = (this.innerWidth - totalWidth) / 2;
        const y = this.lineHeight() * 2;
        for (const button of this._buttons) {
            button.x = x;
            button.y = y;
            x += button.width + sp;
        }
    };

    Window_DiscardItem.prototype.totalButtonWidth = function() {
        const sp = this.buttonSpacing();
        return this._buttons.reduce((r, button) => r + button.width + sp, -sp);
    };

    Window_DiscardItem.prototype.buttonSpacing = function() {
        return 8;
    };

    Window_DiscardItem.prototype.refresh = function() {
        Window_Selectable.prototype.refresh.call(this);
        const rect = this.itemRect(0);
        const lineHeight = this.lineHeight();
        this.drawDiscardName(rect.x, rect.y, rect.width);
        this.drawNumber(rect.x, rect.y + lineHeight, rect.width);
    };

    Window_DiscardItem.prototype.drawDiscardName = function(x, y, width) {
        const text = NuunInventoryManager.inventoryParams(13);
        this.drawText(text, x, y, width, "center");
    };

    Window_DiscardItem.prototype.drawNumber = function(x, y, width) {
        this.resetTextColor();
        this.drawText(this._number, x, y, width, "center");
    };

    Window_DiscardItem.prototype.update = function() {
        Window_Selectable.prototype.update.call(this);
        this.processNumberChange();
    };

    Window_DiscardItem.prototype.playOkSound = function() {
        //
    };

    Window_DiscardItem.prototype.processNumberChange = function() {
        if (this.isOpenAndActive()) {
            if (Input.isRepeated("right")) {
                this.changeNumber(1);
            }
            if (Input.isRepeated("left")) {
                this.changeNumber(-1);
            }
            if (Input.isRepeated("up")) {
                this.changeNumber(10);
            }
            if (Input.isRepeated("down")) {
                this.changeNumber(-10);
            }
            if (Input.isRepeated("pageup")) {
                this.changeNumber(-this._max);
            }
            if (Input.isRepeated("pagedown")) {
                this.changeNumber(this._max);
            }
        }
    };

    Window_DiscardItem.prototype.changeNumber = function(amount) {
        const lastNumber = this._number;
        this._number = (this._number + amount).clamp(0, this._max);
        if (this._number !== lastNumber) {
            this.playCursorSound();
            this.refresh();
        }
    };

    Window_DiscardItem.prototype.maxDigits = function() {
        return 10;
    };

    Window_DiscardItem.prototype.isTouchOkEnabled = function() {
        return false;
    };

    Window_DiscardItem.prototype.onButtonUp = function() {
        this.changeNumber(1);
    };

    Window_DiscardItem.prototype.onButtonUp2 = function() {
        this.changeNumber(10);
    };

    Window_DiscardItem.prototype.onButtonDown = function() {
        this.changeNumber(-1);
    };

    Window_DiscardItem.prototype.onButtonDown2 = function() {
        this.changeNumber(-10);
    };

    Window_DiscardItem.prototype.onButtonPageup = function() {
        this.changeNumber(-this._max);
    };

    Window_DiscardItem.prototype.onButtonPagedown = function() {
        this.changeNumber(this._max);
    };

    Window_DiscardItem.prototype.onButtonOk = function() {
        this.processOk();
    };


    const _Scene_Shop_maxBuy = Scene_Shop.prototype.maxBuy;
    Scene_Shop.prototype.maxBuy = function() {
        const max = _Scene_Shop_maxBuy.apply(this, arguments);
        return $gameParty.getItemSlotAvailableAmount(this._item, max);
    };


    const _Window_ShopBuy_initialize = Window_ShopBuy.prototype.initialize;
    Window_ShopBuy.prototype.initialize = function(rect) {
        _Window_ShopBuy_initialize.apply(this, arguments);
        this._slotItem = null;
    };

    const _Window_ShopBuy_makeItemList = Window_ShopBuy.prototype.makeItemList;
    Window_ShopBuy.prototype.makeItemList = function() {
        _Window_ShopBuy_makeItemList.apply(this, arguments);
        this.setSlotItemdata();
    };

    const _Window_ShopBuy_itemAt = Window_ShopBuy.prototype.itemAt;
    Window_ShopBuy.prototype.itemAt = function(index) {
        const data = _Window_ShopBuy_itemAt.apply(this, arguments);
        if (!this._slotData) {
            this.setSlotItemdata();
        }
        this._slotItem = this._slotData?.[index] || null;
        NuunInventoryManager.slotData = this._slotData[index];
        return data;
    };

    Window_ShopBuy.prototype.slotItem = function() {
        return this.slotItemAt(this.index());
    };

    Window_ShopBuy.prototype.slotItemAt = function(index) {
        return this._slotData && index >= 0 ? this._slotData[index] : null;
    };

    Window_ShopBuy.prototype.setSlotItemdata = function() {
        this._slotData = [];
        for (let i = 0; i < this._data.length; i++) {
            this._slotData[i] = $gameParty.setSlotItemdata(this._data[i], 0);
            this._slotData[i].buy = true;
        }
    };

    const _Window_ShopBuy_isCurrentItemEnabled = Window_ShopBuy.prototype.isCurrentItemEnabled;
    Window_ShopBuy.prototype.isCurrentItemEnabled = function() {
        this._slotItem = this._slotData?.[this.index()] || null;
        return _Window_ShopBuy_isCurrentItemEnabled.apply(this, arguments);
    };

    const _Window_ShopBuy_isEnabled = Window_ShopBuy.prototype.isEnabled;
        Window_ShopBuy.prototype.isEnabled = function(item) {
        return _Window_ShopBuy_isEnabled.apply(this, arguments) && $gameParty.getItemSlotAvailableAmount(item, 1) > 0;
    };

    Window_ShopBuy.prototype.price = function(item) {//再定義
        return this._price[this._slotData.indexOf(this._slotItem)] || 0;
    };

    
    const _Window_ShopNumber_setup = Window_ShopNumber.prototype.setup;
    Window_ShopNumber.prototype.setup = function(item, max, price) {
        if (!!item && this.isUniqueItem()) {
            max = 1;
            //使用回数アイテムの減価償却処理
            if (Imported.NUUN_ItemUseCount && item.meta.ItemUseCount) {
                const count = $gameParty.getUseItemCount(item);
                price = this.depreciation(item, price, count);
            }
        }
        _Window_ShopNumber_setup.call(this, item, max, price);
    };

    Window_ShopNumber.prototype.depreciation = function(item, price, count) {
        const max = Number(NuunItemUseCountManager.getMetaCode(item, "ItemUseCount") || 0);
        if (max > 0) {
            return Math.floor(price * count / max);
        }
        return price;
    };

    Window_ShopNumber.prototype.isUniqueItem = function() {
        const slotData = NuunInventoryManager.slotData;
        return slotData && !slotData.buy && (slotData.type !== "item" || slotData.isUniqueItem());
    };
    

})();