/*:-----------------------------------------------------------------------------------
 * NUUN_FastTravel_SubWindow.js
 * 
 * Copyright (C) 2025 NUUN
 * -------------------------------------------------------------------------------------
 */
/*:
 * @target MZ
 * @plugindesc Fast Travel Subwindow
 * @author NUUN
 * @base NUUN_FastTravel
 * @orderAfter NUUN_FastTravel
 * @version 1.1.1
 * 
 * @help
 * Displays a window that displays information about a specific location in FastTravel.
 * This plugin is an extension plugin for "NUUN_FastTravel".
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Adult content: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, the official forum, or authorized retailers.
 * 
 * Log
 * 12/28/2026 Ver.1.1.1
 * Added support for the paid version of NUUN_FastTravel.
 * 12/27/2026 Ver.1.1.0
 * Changed the plugin to work without NUUN_Base and NUUN_MenuParamListBase.
 * Added a fill display item.
 * 5/17/2025 Ver.1.0.0
 * First edition.
 * 
 * @param FastTravelSubWindowSetting
 * @text Fast Travel Sub Window Settings
 * @default ------------------------------
 * 
 * @param FastTravelSubParamList
 * @desc Configure the items in the fast travel subwindow.
 * @text Fast Travel Sub-Item Settings
 * @type struct<FastTravelSub>[]
 * @default 
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowX
 * @text Fast travel subwindow X coordinate
 * @desc Sets the X coordinate of the fast travel subwindow.
 * @type number
 * @default 0
 * @min -9999
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowY
 * @desc Sets the Y coordinate of the fast travel subwindow.
 * @text Fast travel subwindow Y coordinate
 * @type number
 * @default 68
 * @min -9999
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowWidth
 * @desc Sets the width of the fast travel subwindow.
 * @text Fast travel subwindow width
 * @type number
 * @default 240
 * @min 0
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowRows
 * @desc Sets the number of rows in the fast travel subwindow.
 * @text Fast travel subwindow rows
 * @type number
 * @default 10
 * @min 1
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowVisible
 * @text Fast travel window opacity
 * @desc Makes the fast travel window opaque.
 * @type boolean
 * @default true
 * @parent FastTravelSubWindowSetting
 * 
 */
/*~struct~FastTravelSub:
 *
 * @param DateSelect
 * @text Status to display
 * @desc Specifies the status to display.
 * @type select
 * @option None
 * @value None
 * @option Name(1)(2)(3)(4)(5)(7)(8)(9)(11)(12)(14)(15)
 * @value Name
 * @option Map name(1)(2)(3)(4)(5)(7)(8)(9)(11)(12)(14)(15)
 * @value MapName
 * @option Travel Cost(1)(2)(3)(4)(5)(6)(7)(8)(9)(10)(11)(12)(13)(14)(15)
 * @value GoldCost
 * @option Item Consumption(1)(2)(3)(4)(5)(11)(12)(13)
 * @value ItemCost
 * @option Variable(1)(2)(3)(4)(5)(9)(11)(12)(13)(14)(15)(17)
 * @value Variable
 * @option Original parameter(1)(2)(3)(4)(5)(6)(7)(8)(9)(10)(11)(12)(13)(14)(15)(17)(18)
 * @value OrgParam
 * @option Image (common image)(1)(2)(3)(4)(25)(26)
 * @value Imges
 * @option Free text(1)(2)(3)(4)(35)
 * @value Freetext
 * @option Sub text(1)(2)(3)(4)
 * @value SubText
 * @option Line(1)(2)(3)(4)(5)(8)
 * @value HorzLine
 * @option Fill(1)(2)(3)(4)(5)(8)(27)(28)
 * @value Fill
 * @default None
 * 
 * @param X_Position
 * @text X display col position(1)
 * @desc X display col position
 * @type number
 * @default 1
 * @min 1
 * @max 1
 * 
 * @param Y_Position
 * @desc Y display row position
 * @text Y display row position(2)
 * @type number
 * @default 1
 * @min 1
 * @max 99
 * 
 * @param X_Coordinate
 * @text X coordinate (relative)(3)
 * @desc X coordinate (relative coordinate from X display col position)
 * @type number
 * @default 0
 * @max 9999
 * @min -9999
 * 
 * @param Y_Coordinate
 * @text Y coordinate (relative)(4)
 * @desc Y coordinate (relative coordinate from Y display row position)
 * @type number
 * @default 0
 * @max 9999
 * @min -9999
 * 
 * @param ItemWidth
 * @desc Item, gauge width(0 for default width)
 * @text Item, gauge width(5)
 * @type number
 * @default 0
 * @min 0
 * 
 * @param SystemItemWidth
 * @desc Width of item name (default width at 0)
 * @text Width of item name(6)
 * @type number
 * @default 0
 * @min 0
 * 
 * @param ParamName
 * @desc Set the item name.
 * @text Name(7)
 * @type string
 * @default
 * 
 * @param NameColor
 * @desc System color ID for system items. You can enter the color code in the text tab.
 * @text Name color(8)
 * @type color
 * @default 16
 * @min 0
 * 
 * @param Align
 * @desc Align.
 * @text Align(9)
 * @type select
 * @option Left
 * @value 'left'
 * @option Right
 * @value 'right'
 * @option Center
 * @value 'center'
 * @default 'left'
 * 
 * @param paramUnit
 * @desc Set the units.
 * @text Unit(10)
 * @type string
 * @default 
 * 
 * @param FontSize
 * @desc Font size (difference from main font)
 * @text Font size(11)
 * @type number
 * @default 0
 * @min -99
 * 
 * @param FontFace
 * @desc Sets the font for item names.
 * @text Item name font(12)
 * @type string
 * @default 
 * 
 * @param ValueFontFace
 * @desc Sets the font for parameter text.
 * @text Parameter font(13)
 * @type string
 * @default 
 * 
 * @param Icon
 * @desc Set the icon.
 * @text Icon(14)
 * @type icon
 * @default 0
 * 
 * @param IconY
 * @desc Specifies the Y coordinate to adjust the icon (relative).
 * @text Icon adjustment Y coordinate(15)
 * @type number
 * @default 2
 * @min -99
 * 
 * @param DetaEval
 * @desc Enter an evaluation formula or string.
 * @text Evaluation formula or string(javaScript)(16)
 * @type combo
 * @option '$gameVariables.value(0);//Variable'
 * @option 'item;//Item data'
 * @default 
 * 
 * @param VariableId
 * @desc Specify the variable ID.
 * @text Variable(17)
 * @type variable
 * @default 0
 * 
 * @param Decimal
 * @text Number of decimal places(18)
 * @desc The number of decimal places that can be displayed.
 * @type number
 * @default 0
 * @min 0
 * @max 99
 * 
 * @param ImgSetting
 * @text Image settings
 * @default ------------------------------
 * 
 * @param ImgData
 * @desc Specifies the image to display.
 * @text Image(25)
 * @type file
 * @dir img/
 * @default 
 * @parent ImgSetting
 * 
 * @param ImgMaxHeight
 * @desc Maximum image height (specified in number of lines) 0 for no shrinking
 * @text Maximum image height(26)
 * @type number
 * @default 0
 * @min 0
 * @parent ImgSetting
 * 
 * @param OtherSetting
 * @text Other settings
 * @default ------------------------------
 * 
 * @param ImgHeight
 * @text Height(27)
 * @desc Specifies the fill height. 0 uses the window's inner height.
 * @type number
 * @default 0
 * @min 0
 * @parent OtherSetting
 *
 * @param Opacity
 * @text Opacity(28)
 * @desc Specifies the fill opacity.
 * @type number
 * @default 255
 * @min 0
 * @max 255
 * @parent OtherSetting
 * 
 * @param Text
 * @desc Enter the text of the free text. (Text code can be used)
 * @text Free text text(35)
 * @type multiline_string
 * @default
 * @parent OtherSetting
 * 
 * @param CondSetting
 * @text Display condition settings
 * @default ------------------------------
 * 
 * @param Conditions
 * @desc Specify the conditions under which the item will be displayed. (JavaScript)
 * @text Item Conditions(all)
 * @type combo
 * @option '$gameVariables.value(0);//Variables'
 * @default 
 *
 */
/*:ja
 * @target MZ
 * @plugindesc ファストトラベルサブウィンドウ
 * @author NUUN
 * @base NUUN_FastTravel
 * @orderAfter NUUN_FastTravel
 * @version 1.0.0
 * 
 * @help
 * ファストラベルに特定の場所の情報を表示するウィンドウを表示します。
 * このプラグインはNUUN_FastTravelの拡張プラグインです。
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 成人向け：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、公式フォーラム、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 更新履歴
 * 2026/12/28 Ver.1.1.1
 * NUUN_FastTravel有料版の対応。
 * 2026/12/27 Ver.1.1.0
 * NUUN_Base、NUUN_MenuParamListBaseなしで実行できるように仕様を変更。
 * 塗りつぶし項目を追加。
 * 2025/5/17 Ver.1.0.0
 * 初版
 * 
 * @param FastTravelSubWindowSetting
 * @text ファストトラベルサブウィンドウ設定
 * @default ------------------------------
 * 
 * @param FastTravelSubParamList
 * @desc ファストトラベルサブウィンドウの項目を設定します。
 * @text ファストトラベルサブ項目設定
 * @type struct<FastTravelSub>[]
 * @default 
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowX
 * @text ファストトラベルサブウィンドウX座標
 * @desc ファストトラベルサブウィンドウのX座標
 * @type number
 * @default 0
 * @min -9999
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowY
 * @desc ファストトラベルサブウィンドウのY座標
 * @text ファストトラベルサブウィンドウY座標
 * @type number
 * @default 68
 * @min -9999
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowWidth
 * @desc ファストトラベルサブウィンドウの横幅。
 * @text ファストトラベルサブウィンドウ横幅
 * @type number
 * @default 240
 * @min 0
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowRows
 * @desc ファストトラベルサブウィンドウの行数。
 * @text ファストトラベルサブウィンドウ行数
 * @type number
 * @default 10
 * @min 1
 * @parent FastTravelSubWindowSetting
 * 
 * @param FastTravelSubWindowVisible
 * @text ファストトラベルウィンドウ不透明化
 * @desc ファストトラベルウィンドウを不透明化する。
 * @type boolean
 * @default true
 * @parent FastTravelSubWindowSetting
 * 
 */
/*~struct~FastTravelSub:ja
 *
 * @param DateSelect
 * @text 表示する項目
 * @desc 表示する項目を指定します。
 * @type select
 * @option なし
 * @value None
 * @option 名称のみ(1)(2)(3)(4)(5)(7)(8)(9)(11)(12)(14)(15)
 * @value Name
 * @option マップ名(1)(2)(3)(4)(5)(7)(8)(9)(11)(12)(14)(15)
 * @value MapName
 * @option 移動費(1)(2)(3)(4)(5)(6)(7)(8)(9)(10)(11)(12)(13)(14)(15)
 * @value GoldCost
 * @option 移動アイテム消費(1)(2)(3)(4)(5)(11)(12)(13)
 * @value ItemCost
 * @option 変数(1)(2)(3)(4)(5)(9)(11)(12)(13)(14)(15)(17)
 * @value Variable
 * @option 独自パラメータ(1)(2)(3)(4)(5)(6)(7)(8)(9)(10)(11)(12)(13)(14)(15)(16)(18)
 * @value OrgParam
 * @option 画像（共通画像）(1)(2)(3)(4)(25)(26)
 * @value Imges
 * @option フリーテキスト(1)(2)(3)(4)(35)
 * @value Freetext
 * @option サブテキスト(1)(2)(3)(4)
 * @value SubText
 * @option ライン(1)(2)(3)(4)(5)(8)
 * @value HorzLine
 * @option 塗りつぶし(1)(2)(3)(4)(5)(8)(27)(28)
 * @value Fill
 * @default None
 * 
 * @param X_Position
 * @text X表示列位置(1)
 * @desc X表示列位置
 * @type number
 * @default 1
 * @min 1
 * @max 4
 * 
 * @param Y_Position
 * @desc Y表示行位置
 * @text Y表示行位置(2)
 * @type number
 * @default 1
 * @min 1
 * @max 99
 * 
 * @param X_Coordinate
 * @text X座標（相対）(3)
 * @desc X座標（X表示列位置からの相対座標）
 * @type number
 * @default 0
 * @max 9999
 * @min -9999
 * 
 * @param Y_Coordinate
 * @text Y座標（相対）(4)
 * @desc Y座標（Y表示行位置からの相対座標）
 * @type number
 * @default 0
 * @max 9999
 * @min -9999
 * 
 * @param ItemWidth
 * @desc 項目、ゲージ横幅（0でデフォルト幅）
 * @text 項目、ゲージ横幅(5)
 * @type number
 * @default 0
 * @min 0
 * 
 * @param SystemItemWidth
 * @desc 項目名称の横幅（0でデフォルト幅）
 * @text 項目名称横幅(6)
 * @type number
 * @default 0
 * @min 0
 * 
 * @param ParamName
 * @desc 項目の名称を設定します。
 * @text 名称(7)
 * @type string
 * @default
 * 
 * @param NameColor
 * @desc 項目名称のシステムカラーID。テキストタブでカラーコードを入力できます。
 * @text 項目名称文字色(8)
 * @type color
 * @default 16
 * @min 0
 * 
 * @param Align
 * @desc 文字揃え。
 * @text 文字揃え(9)
 * @type select
 * @option 左
 * @value 'left'
 * @option 右
 * @value 'right'
 * @option 中央
 * @value 'center'
 * @default 'left'
 * 
 * @param paramUnit
 * @desc 単位を設定します。
 * @text 単位(10)
 * @type string
 * @default 
 * 
 * @param FontSize
 * @desc フォントサイズ（メインフォントからの差）
 * @text フォントサイズ(11)
 * @type number
 * @default 0
 * @min -99
 * 
 * @param FontFace
 * @desc 項目名称のフォントを設定します。
 * @text 項目名称フォント(12)
 * @type string
 * @default 
 * 
 * @param ValueFontFace
 * @desc 数値のフォントを設定します。
 * @text 数値フォント(13)
 * @type string
 * @default 
 * 
 * @param Icon
 * @desc アイコンを設定します。
 * @text アイコン(14)
 * @type icon
 * @default 0
 * 
 * @param IconY
 * @desc アイコンを調整するY座標を指定します。(相対)
 * @text アイコン調整Y座標(15)
 * @type number
 * @default 2
 * @min -99
 * 
 * @param DetaEval
 * @desc 評価式または文字列を記入します。
 * @text 評価式or文字列(javaScript)(16)
 * @type combo
 * @option '$gameVariables.value(0);//ゲーム変数'
 * @option 'item;//アイテムデータ'
 * @default 
 * 
 * @param VariableId
 * @desc 変数IDを指定します。
 * @text 変数(17)
 * @type variable
 * @default 0
 * 
 * @param Decimal
 * @text 小数点桁数(18)
 * @desc 表示出来る小数点桁数。
 * @type number
 * @default 0
 * @min 0
 * @max 99
 * 
 * @param ImgSetting
 * @text 画像設定
 * @default ------------------------------
 * 
 * @param ImgData
 * @desc 表示する画像を指定します。
 * @text 画像(25)
 * @type file
 * @dir img/
 * @default 
 * @parent ImgSetting
 * 
 * @param ImgMaxHeight
 * @desc 画像の最大縦幅（行数で指定）0で縮小無し
 * @text 画像の最大縦幅(26)
 * @type number
 * @default 0
 * @min 0
 * @parent ImgSetting
 * 
 * @param OtherSetting
 * @text その他設定
 * @default ------------------------------
 * 
 * @param ImgHeight
 * @text 縦幅(27)
 * @desc 塗りつぶしの縦幅を指定します。0でウィンドウの内部縦幅になります。
 * @type number
 * @default 0
 * @min 0
 * @parent OtherSetting
 *
 * @param Opacity
 * @text 不透明度(28)
 * @desc 塗りつぶしの不透明度を指定します。
 * @type number
 * @default 255
 * @min 0
 * @max 255
 * @parent OtherSetting
 * 
 * @param Text
 * @desc フリーテキストのテキストを記入します。(制御文字使用可能)
 * @text フリーテキストのテキスト(35)
 * @type multiline_string
 * @default
 * @parent OtherSetting
 * 
 * @param CondSetting
 * @text 表示条件設定
 * @default ------------------------------
 * 
 * @param Conditions
 * @desc 項目が表示される条件を指定します。(JavaScript)
 * @text 項目条件(all)
 * @type combo
 * @option '$gameVariables.value(0);//ゲーム変数'
 * @default 
 *
 */

var Imported = Imported || {};
Imported.NUUN_FastTravel_SubWindow = true;

(() => {
    const params = Nuun_PluginParams_FastTravel.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    NuunFastTravelManager.subWindowParams = function(code) {
        switch (code) {
            case 0:
                return params.FastTravelSubParamList || [];
            case 1:
                return params.FastTravelSubWindowX;
            case 2:
                return params.FastTravelSubWindowY;
            case 3:
                return params.FastTravelSubWindowWidth;
            case 4:
                return params.FastTravelSubWindowRows;
            case 5:
                return params.FastTravelSubWindowVisible;
        }
    };

    const _Scene_Map_createFastTravel = Scene_Map.prototype.createFastTravel;
    Scene_Map.prototype.createFastTravel = function() {
        _Scene_Map_createFastTravel.apply(this, arguments);
        this.createFastTravelSubWindow();
    };

    Scene_Map.prototype.createFastTravelSubWindow = function() {
        const rect = this.fastTravelSubWindowRect();
        this._fastTravelSubWindow = new Window_FastTravelSub(rect);
        this.addWindow(this._fastTravelSubWindow);
        this._fastTravel.setSubWindow(this._fastTravelSubWindow);
    };

    Scene_Map.prototype.fastTravelSubWindowRect = function() {
        const wx = NuunFastTravelManager.subWindowParams(1);
        const wy = NuunFastTravelManager.subWindowParams(2);
        const width = NuunFastTravelManager.subWindowParams(3);
        const ww = Math.min(Graphics.boxWidth - wx, width > 0 ? width : Graphics.boxWidth);
        const wh = this.calcWindowHeight(NuunFastTravelManager.subWindowParams(4), true);
        return new Rectangle(wx, wy, ww, wh);
    };

    Window_FastTravel.prototype.setFastTravelSubWindow = function(fastTravel) {
        if (this._setSubWindow) {
            this._setSubWindow.setFastTravel(fastTravel);
        }
    };

    function Window_FastTravelSub() {
        this.initialize(...arguments);
    }
    
    Window_FastTravelSub.prototype = Object.create(Window_Selectable.prototype);
    Window_FastTravelSub.prototype.constructor = Window_FastTravelSub;
    
    Window_FastTravelSub.prototype.initialize = function(rect) {
        Window_Selectable.prototype.initialize.call(this, rect);
        this.opacity = NuunFastTravelManager.subWindowParams(5) ? 255 : 0;
        const list = NuunFastTravelManager.subWindowParams(0);
        if (list.length > 0) {
            this._contentsData = new Nuun_FastTravelListContents(this);
        }
    };

    Window_FastTravelSub.prototype.setFastTravel = function(fastTravel) {
        this.contentsBack.clear();
        this._item = fastTravel;
        if (fastTravel && fastTravel.SubImgSetting) {
            this.fastTravelSunImg(fastTravel.SubImgSetting);
        }
        this.refresh();
    };
    
    Window_FastTravelSub.prototype.refresh = function() {
        this.contents.clear();
        if (!this._contentsData) return;
        const item = this._item;
        if (!item) return;
        const bitmap = this._contentsData.loadCheckBitmap(item);
        if (bitmap && !bitmap.isReady()) {
            bitmap.addLoadListener(() => {
                if (this._item === item) {
                    this.refresh();
                }
            });
        } else {
            this.drawItemContents(item);
        }
    };

    Window_FastTravelSub.prototype.drawItemContents = function(item) {
        if (this._contentsData) {
            this._contentsData.setItem(item);
            this._contentsData.refresh();
        }
    };

    Window_FastTravelSub.prototype.fastTravelSunImg = function(list) {
        const item = this._item;
        list.forEach(img => {
            if (img.SubImage) {
                const bitmap = NuunFastTravelManager.LoadPictures(img.SubImage);
                bitmap.addLoadListener(() => {
                    if (this._item === item) {
                        this.drawSunImg(bitmap, img);
                    }
                });
            }
        });
    };

    Window_FastTravelSub.prototype.drawSunImg = function(bitmap, data) {
        if (data.SubImageHeight > 0) {
            const width = this.innerWidth - data.SubImageX;
            const height = Math.min(data.SubImageHeight, this.innerHeight - data.SubImageY);
            const scalex = Math.min(1.0, width / bitmap.width);
            const scaley = Math.min(1.0, height / bitmap.height);
            const scale = scalex > scaley ? scaley : scalex;
            const dw = Math.floor(bitmap.width * scale);
            const dh = Math.floor(bitmap.height * scale);
            const x = Math.floor(width / 2 - dw / 2) + data.SubImageX;
            const y = data.SubImageY;
            this.contentsBack.blt(bitmap, 0, 0, bitmap.width, bitmap.height, x, y, dw, dh);
        } else {
            this.contentsBack.blt(bitmap, 0, 0, bitmap.width, bitmap.height, data.SubImageX, data.SubImageY);
        }   
    };

    Window_FastTravelSub.prototype.numberWidth = function() {
        return this.textWidth("0000");
    };


    class Nuun_FastTravelListContents {
        constructor(_window) {
            this._window = _window;
            this.language_Jp = $gameSystem.isJapanese();
            this._list = NuunFastTravelManager.subWindowParams(0);
        }

        maxContentsCols() {
            return 1;
        }

        itemContentsWidth(width) {
            return Math.floor(width / this.maxContentsCols()) - this._window.colSpacing() - 4;
        }

        itemWidth(width) {
            return Math.floor(width / this.maxContentsCols());
        }
    
        systemWidth(swidth, width) {
            return swidth > 0 ? swidth : Math.floor(width / 3);
        }

        setItem(item) {
            this._item = item;
        }

        getParamsList() {
            return this._list;
        }

        loadCheckBitmap() {
            let bitmap = null;
            let loadBitmap = null;
            const list = this.getParamsList();
            if (!!list) {
                for (const data of list) {
                    switch (data.DateSelect) {
                        case "Imges":
                            if (!!data.ImgData) {
                                loadBitmap = NuunFastTravelManager.LoadPictures(data.ImgData);
                                if (loadBitmap && !loadBitmap.isReady()) {
                                    bitmap = loadBitmap;
                                }
                            }
                            break;
                    }
                }
            }
            return bitmap;
        }

        isImage(data) {
            switch (data.DateSelect) {
                case "Image":
                case "Fill":
                    return true;
                default:
                    return false;
            }
        }

        refresh() {
            if (this._item) {
                this.itemRefresh();
            }
        }

        itemRefresh() {
            const w = this._window;
            const rect = w.itemRect(0);
            const itemWidth = this.itemWidth(rect.width);
            const lineHeight = w.lineHeight();
            const colSpacing = w.colSpacing();
            const list = this.getParamsList();
            for (const data of list) {
                w.resetFontSettings();
                const x_Position = data.X_Position;
                const y_Position = data.Y_Position;
                const position = Math.min(x_Position, this.maxContentsCols());
                const x = (data.X_Coordinate || 0) + (itemWidth + colSpacing) * (position - 1);
                const y = (y_Position - 1) * lineHeight + rect.y + (data.Y_Coordinate || 0);
                const width = Math.min(data.ItemWidth && data.ItemWidth > 0 ? Math.min(data.ItemWidth, rect.width - x) : itemWidth, rect.width - x);
                const height = (data.ImgHeight || w.innerHeight);
                this.drawContentsBase(data, x + rect.x, y, width, height, this._item);
            }
        }

        drawContentsBase(data, x, y, width, height, item) {
            if (data.Conditions && !this.getEvalParam(data.Conditions)) return;
            const method = 'drawContents' + data.DateSelect;
            this[method](data, x, y, width, height, item);
        }

        drawContentsNone(data, x, y, width, item) {
    
        }

        drawContentsHorzLine(data, x, y, width, height, item) {
            const w = this._window;
            const lineY = y + w.lineHeight() / 2 - 1;
            w.contents.paintOpacity = 48;
            w.contents.fillRect(x, lineY, width, 2, NuunFastTravelManager.getColorCode(data.NameColor));
            w.contents.paintOpacity = 255;
        }

        drawContentsName(data, x, y, width) {
            const w = this._window;
            if (data.Icon && data.Icon > 0) {
                if (_versionCheck()) {
                    const iconY = y + (w.lineHeight() - ImageManager.iconHeight) / 2;
                    const delta = ImageManager.standardIconWidth - ImageManager.iconWidth;
                    const textMargin = ImageManager.standardIconWidth + 4;
                    width = Math.max(0, width - textMargin);
                    w.drawIcon(data.Icon, x + delta / 2, iconY + (data.IconY || 0));
                    x += textMargin;
                } else {//Ver.1.8.1以前
                    w.drawIcon(data.Icon, x, y + (data.IconY || 0));
                    const iconWidth = ImageManager.iconWidth + 4;
                    x += iconWidth;
                    width = Math.max(0, width - iconWidth);
                }
            }
            w.contents.fontSize = $gameSystem.mainFontSize() + (data.FontSize || 0);
            w.changeTextColor(NuunFastTravelManager.getColorCode(data.NameColor));
            const nameText = data.ParamName ? data.ParamName : '';
            this.setContentsFontFace(data);
            w.drawText(nameText, x, y, width, data.Align);
        }

        drawContentsMapName(data, x, y, width) {
            const w = this._window;
            this.drawContentsText(this._item.FastTravelName, data, x, y, width, this._item);
        }

        drawContentsGoldCost(data, x, y, width) {
            if (!NuunFastTravelManager.getFastTravelCost) return;//関数チェック
            const w = this._window;
            const cost = NuunFastTravelManager.getFastTravelCost(this._item);
            this.drawContentsText(cost, data, x, y, width, this._item, TextManager.currencyUnit);
        }

        drawContentsItemCost(data, x, y, width) {
            if (!NuunFastTravelManager.getFastTravelItemCost) return;//関数チェック
            const item = $dataItems[this._item.ItemCost > 0 ? this._item.ItemCost : NuunFastTravelManager.fastTravelParams(47) ?? 0];
            if (!item) return;
            const w = this._window;
            const cost = NuunFastTravelManager.getFastTravelItemCost(this._item);
            w.contents.fontSize = $gameSystem.mainFontSize() + (data.FontSize || 0);
            this.setContentsFontFace(data);
            const costWidth = w.numberWidth();
            w.drawItemName(item, x, y, Math.max(0, width - costWidth));
            w.drawText("x", x, y, width - w.textWidth("00"), "right");
            this.setContentsValueFontFace(data);
            w.drawText(cost, x + width - costWidth, y, costWidth, "right");
        }

        drawContentsOrgParam(data, x, y, width) {
            const w = this._window;
            let text = data.DetaEval ? this.getEvalParam(data.DetaEval) : "";
            if (Number.isFinite(text)) {
                text = NuunFastTravelManager.numPercentage(text, ((data.Decimal || 0) - 2) || 0, true);
            }
            this.drawContentsText(text, data, x, y, width, this._item);
        }

        drawContentsVariable(data, x, y, width) {
            const w = this._window;
            if (data.VariableId > 0) {
                let text = $gameVariables.value(data.VariableId);
                if (Number.isFinite(text)) {
                    text = NuunFastTravelManager.numPercentage(text, ((data.Decimal || 0) - 2) || 0, true);
                }
                this.drawContentsText(text, data, x, y, width, this._item);
            }
        }

        drawContentsSubText(data, x, y, width) {
            this._window.drawTextEx(this._item.SubText, x, y, width);
        }

        drawContentsFreetext(data, x, y, width) {
            this._window.drawTextEx(data.Text, x, y, width);
        }

        drawContentsImges(data, x, y, width, height) {
            if (!data.ImgData) return;
            const w = this._window;
            const bitmap = NuunFastTravelManager.LoadPictures(data.ImgData);
            if (!bitmap || !bitmap.isReady()) return;
            const iw = bitmap.width;
            const ih = bitmap.height;
            if (iw <= 0 || ih <= 0) return;
            const maxHeight = data.ImgMaxHeight > 0 ? data.ImgMaxHeight * w.lineHeight() : ih;
            const scale = Math.min(1.0, maxHeight / ih);
            const dw = Math.floor(iw * scale);
            const dh = Math.floor(ih * scale);
            w.contents.blt(bitmap, 0, 0, iw, ih, x, y, dw, dh);
        }

        drawContentsFill(data, x, y, width, height, actor) {
            const w = this._window;
            w.contents.paintOpacity = data.Opacity ?? 255;
            w.contents.fillRect(x, y, width, height, NuunFastTravelManager.getColorCode(data.NameColor));
            w.changePaintOpacity(true);
        }

        drawContentsText(text, data, x, y, width, item, unit) {
            const w = this._window;
            if (data.Icon && data.Icon > 0) {
                if (_versionCheck()) {
                    const iconY = y + (w.lineHeight() - ImageManager.iconHeight) / 2;
                    const delta = ImageManager.standardIconWidth - ImageManager.iconWidth;
                    const textMargin = ImageManager.standardIconWidth + 4;
                    width = Math.max(0, width - textMargin);
                    w.drawIcon(data.Icon, x + delta / 2, iconY + (data.IconY || 0));
                    x += textMargin;
                } else {//Ver.1.8.1以前
                    w.drawIcon(data.Icon, x, y + (data.IconY || 0));
                    const iconWidth = ImageManager.iconWidth + 4;
                    x += iconWidth;
                    width = Math.max(0, width - iconWidth);
                }
            }
            const nameText = data.ParamName || "";
            w.contents.fontSize = $gameSystem.mainFontSize() + (data.FontSize || 0);
            this.setContentsFontFace(data);
            w.changeTextColor(NuunFastTravelManager.getColorCode(data.NameColor));
            const textWidth = !nameText ? 0 : (data.Align === 'left' && data.SystemItemWidth === 0 ? w.textWidth(nameText) : this.systemWidth(data.SystemItemWidth, width));
            w.drawText(nameText, x, y, textWidth);
            w.resetTextColor();
            this.setContentsValueFontFace(data);
            const padding = textWidth > 0 ? w.itemPadding() : 0;
            this.drawContentsParamUnitText(text, data, x + textWidth + padding, y, width - (textWidth + padding), unit);
        }

        drawContentsParamUnitText(text, data, x, y, width, unit) {
            const w = this._window;
            const padding = w.itemPadding();
            const align = data.Align || 'right';
            unit = !!data.paramUnit ? data.paramUnit : (unit || "");
            if (!unit) {
                w.drawText(text, x, y, width, align);
                return;
            }
            this.setContentsFontFace(data);
            const unitWidth = w.textWidth(unit) + padding;
            this.setContentsValueFontFace(data);
            const valueWidth = Math.max(0, width - unitWidth);
            const textWidth = Math.min(w.textWidth(text), valueWidth);
            w.drawText(text, x, y, valueWidth, align);
            let unitX = 0;
            if (align === 'left') {
                unitX = x + textWidth + padding;
            } else if (align === 'center') {
                unitX = x + (valueWidth + textWidth) / 2 + padding;
            } else {
                unitX = x + valueWidth + padding;
            }
            w.changeTextColor(NuunFastTravelManager.getColorCode(data.NameColor));
            this.setContentsFontFace(data);
            w.drawText(unit, unitX, y, unitWidth - padding);
        }

        setContentsFontFace(data) {
            this._window.contents.fontFace = data.FontFace ? data.FontFace : $gameSystem.mainFontFace();
        }
    
        setContentsValueFontFace(data) {
            this._window.contents.fontFace = data.ValueFontFace ? data.ValueFontFace : $gameSystem.mainFontFace();
        }

        getEvalParam(param) {
            if (Number.isFinite(Number(param))) return Number(param);
            try {
                const v = $gameVariables._data;
                const item = this._item;
                const map = $dataMap;
                return eval(param);
            } catch (error) {
                return 0;
            }
        }
       
    };

    function _versionCheck() {
        //MZ
        switch (Utils.RPGMAKER_VERSION) {
            case "1.9.0":
            case "1.10.0":
            case "1.11.0":
            case "1.12.0":
                return true;
            default:
                return false;
        }
    };

    
})();