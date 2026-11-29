/*:-----------------------------------------------------------------------------------
 * NUUN_ItemListImage .js
 * 
 * Copyright (C) 2024 NUUN
 * -------------------------------------------------------------------------------------
 */
/*:
 * @target MZ
 * @plugindesc Item list imaging
 * @author NUUN
 * @orderAfter NUUN_Inventory
 * @orderBefore NUUN_ItemNum
 * @version 1.1.0
 * 
 * @help
 * Displays images in the item list.
 * 
 * Item Notes
 * <ItemListImg:[url]> Displays the image.
 * [url]:Images directly under pictures
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, the official forum, or authorized retailers.
 * 
 * Log
 * 11/29/2026 Ver.1.1.0
 * Added compatibility with NUUN_Inventory.
 * Changed the plugin to work without NUUN_Base.
 * Fixed an issue where an error occurred when displaying items with no image specified.
 * 10/13/2024 Ver.1.0.1
 * Fixed Exclude unused files in settings images to exclude them.
 * 10/12/2024 Ver.1.0.0
 * First edition.
 * 
 * @param ItemNameShow
 * @text Item Name Display
 * @desc Displays the item name.
 * @type boolean
 * @default true
 * 
 * @param ItemSetting
 * @text Item Settings
 * @default ------------------------------
 * 
 * @param ItemWindowSetting
 * @desc Sets the display settings for the item window.
 * @text Item window display settings
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"5","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent ItemSetting
 * 
 * @param ShopItemSetting
 * @text Shop Settings
 * @default ------------------------------
 * 
 * @param ShopWindowBuySetting
 * @desc Sets the display settings for the shop window when purchasing.
 * @text Shop window purchase display settings
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"3","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent ShopItemSetting
 * 
 * @param ShopWindowSellSetting
 * @desc Sets the display settings for the shop window when selling.
 * @text Shop window display settings when selling
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"5","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent ShopItemSetting
 * 
 * @param EquipItemSetting
 * @text Equipment list settings
 * @default ------------------------------
 * 
 * @param EquipWindowSetting
 * @desc Sets the display settings for the equipment window.
 * @text Equipment window display settings
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"3","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent EquipItemSetting
 * 
 * @param BattleItemSetting
 * @text Battle Item List Settings
 * @default ------------------------------
 * 
 * @param BattleWindowSetting
 * @desc Sets the display settings for the battle item window.
 * @text Battle item window display settings
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"5","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent BattleItemSetting
 * 
 * @noteParam ItemListImg
 * @noteDir img/pictures
 * @noteType file
 * @noteData items
 * 
 */
/*~struct~ItemImgSetting:
 * 
 * @param ItemImgCols
 * @text Number of columns in item list
 * @desc The number of columns in the item window.
 * @type number
 * @default 5
 * @min 1
 * 
 * @param ItemRectHeight
 * @text Item Height
 * @desc The height of the item. 0 is the same as the width.
 * @type number
 * @default 0
 * 
 * @param ItemNameX
 * @text Item name X coordinate
 * @desc Item name X coordinate.
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemNameY
 * @desc Item name Y coordinate.
 * @text Item name Y coordinate
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemNumberX
 * @text Item quantity (selling price) X coordinate
 * @desc X coordinate of item quantity (selling price)
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemNumberY
 * @desc Y coordinate of item quantity (selling price)
 * @text Item quantity (selling price) Y coordinate
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemBitmapX
 * @text Item image X coordinate
 * @desc X coordinate of item image (-1 is center)
 * @type number
 * @default -1
 * @min -1
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc アイテムリスト画像化
 * @author NUUN
 * @orderAfter NUUN_Inventory
 * @orderBefore NUUN_ItemNum
 * @version 1.1.0
 * 
 * @help
 * アイテム一覧に画像を表示させます。
 * 
 * アイテムのメモ欄
 * <ItemListImg:[url]> 画像を表示します。
 * [url]:pictures直下の画像
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、公式フォーラム、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 更新履歴
 * 2026/11/29 Ver.1.1.0
 * NUUN_Inventoryへの対応。
 * NUUN_Baseなしで実行できるように仕様を変更。
 * 画像指定がない項目を表示する際にエラーが出る問題を修正。
 * 2024/10/13 Ver.1.0.1
 * 設定画像の未使用ファイルを除外するを除外するように修正。
 * 2024/10/12 Ver.1.0.0
 * 初版
 * 
 * @param ItemNameShow
 * @text アイテム名表示
 * @desc アイテム名を表示します。
 * @type boolean
 * @default true
 * 
 * @param ItemSetting
 * @text アイテム設定
 * @default ------------------------------
 * 
 * @param ItemWindowSetting
 * @desc アイテムウィンドウの表示設定を行います。
 * @text アイテムウィンドウ表示設定
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"5","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent ItemSetting
 * 
 * @param ShopItemSetting
 * @text ショップ設定
 * @default ------------------------------
 * 
 * @param ShopWindowBuySetting
 * @desc ショップウィンドウの購入時の表示設定を行います。
 * @text ショップウィンドウ購入時表示設定
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"3","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent ShopItemSetting
 * 
 * @param ShopWindowSellSetting
 * @desc ショップウィンドウの売却時の表示設定を行います。
 * @text ショップウィンドウ売却時表示設定
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"5","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent ShopItemSetting
 * 
 * @param EquipItemSetting
 * @text 装備一覧設定
 * @default ------------------------------
 * 
 * @param EquipWindowSetting
 * @desc 装備ウィンドウの表示設定を行います。
 * @text 装備ウィンドウ表示設定
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"3","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent EquipItemSetting
 * 
 * @param BattleItemSetting
 * @text 戦闘アイテム一覧設定
 * @default ------------------------------
 * 
 * @param BattleWindowSetting
 * @desc 戦闘アイテムウィンドウの表示設定を行います。
 * @text 戦闘アイテムウィンドウ表示設定
 * @type struct<ItemImgSetting>
 * @default {"ItemImgCols":"5","ItemRectHeight":"0","ItemNameX":"0","ItemNameY":"112","ItemNumberX":"0","ItemNumberY":"0","ItemBitmapX":"-1"}
 * @parent BattleItemSetting
 * 
 * @noteParam ItemListImg
 * @noteDir img/pictures
 * @noteType file
 * @noteData items
 * 
 */
/*~struct~ItemImgSetting:ja
 * 
 * @param ItemImgCols
 * @text アイテム一覧列数
 * @desc アイテムウィンドウの列数。
 * @type number
 * @default 5
 * @min 1
 * 
 * @param ItemRectHeight
 * @text 項目高さ
 * @desc 項目の高さ。0で横幅と同じ
 * @type number
 * @default 0
 * 
 * @param ItemNameX
 * @text アイテム名X座標
 * @desc アイテム名のX座標
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemNameY
 * @desc アイテム名のY座標
 * @text アイテム名Y座標
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemNumberX
 * @text アイテム個数(売値)X座標
 * @desc アイテム個数(売値)のX座標
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemNumberY
 * @desc アイテム個数(売値)のY座標
 * @text アイテム個数(売値)Y座標
 * @type number
 * @default 0
 * @min -9999
 * 
 * @param ItemBitmapX
 * @text アイテム画像X座標
 * @desc アイテム画像のX座標(-1で中央)
 * @type number
 * @default -1
 * @min -1
 * 
 */

var Imported = Imported || {};
Imported.NUUN_ItemListImage = true;

(() => {
    class Nuun_PluginParams_ItemListImage {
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

    window.Nuun_PluginParams_ItemListImage = Nuun_PluginParams_ItemListImage;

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

    const params = Nuun_PluginParams_ItemListImage.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunItemListImageManager() {
        throw new Error("This is a static class");
    }

    window.NuunItemListImageManager = NuunItemListImageManager;

    NuunItemListImageManager.getMetaCode = function(object, method) {
        if (!object || !object.meta[method]) return null;
        const meta = object.meta[method];
        if (meta === true) {
            return null;
        }
        if (meta.indexOf('[') >= 0) {
            const log = "The parameter contains []. Please remove the [] and enter it.";
            throw ["ParameterError", log];
        }
        return meta;
    };

    NuunItemListImageManager.itemListImageParams = function(code) {
        switch (code) {
            case 0:
                return params.ItemWindowSetting;
            case 1:
                return params.ShopWindowBuySetting;
            case 2:
                return params.ShopWindowSellSetting;
            case 3:
                return params.EquipWindowSetting;
            case 4:
                return params.BattleWindowSetting;
            case 5:
                return params.ItemNameShow;
        }
    };

    NuunItemListImageManager.LoadPictures = function(filename) {
        const bitmap = ImageManager.loadBitmap("img/", filename);
        return bitmap;
    };

    NuunItemListImageManager.getColorCode = function(color) {
        if (typeof(color) === "string" && color.indexOf('#') === 0) {
            return color;
        }
        return ColorManager.textColor(color);
    };

    Window_Selectable.prototype.getItemImgNameX = function() {
        return NuunItemListImageManager.itemListImageParams(0)?.ItemNameX ?? 0;
    };

    Window_Selectable.prototype.getItemImgNameY = function() {
        return NuunItemListImageManager.itemListImageParams(0)?.ItemNameY ?? 0;
    };

    Window_Selectable.prototype.getItemImgNumberX = function() {
        return NuunItemListImageManager.itemListImageParams(0)?.ItemNumberX ?? 0;
    };

    Window_Selectable.prototype.getItemImgNumberY = function() {
        return NuunItemListImageManager.itemListImageParams(0)?.ItemNumberY ?? 0;
    };

    Window_Selectable.prototype.getItemBitmapX = function() {
        return NuunItemListImageManager.itemListImageParams(0)?.ItemBitmapX ?? -1;
    };

    Window_Selectable.prototype.getItemBitmapY = function() {
        return 0;
    };

    Window_Selectable.prototype.isItemName = function() {
        return NuunItemListImageManager.itemListImageParams(5);
    };

    Window_Selectable.prototype.getItemBitmap = function(item) {
        if (!item.meta.ItemListImg) return null;
        const image = NuunItemListImageManager.getMetaCode(item, "ItemListImg");
        return image ? NuunItemListImageManager.LoadPictures("pictures/" + image) : null;
    };

    Window_Selectable.prototype.drawItemGraphic = function(bitmap, x, y, width, height) {
        const scale_x = width / bitmap.width;
        const scale_y = height / bitmap.height;
        const scale = Math.min(scale_x, scale_y);
        const itemBitmapX = this.getItemBitmapX();
        const x2 = x + (itemBitmapX >= 0 ? itemBitmapX : (width - bitmap.width * scale) / 2);
        const y2 = y + this.getItemBitmapY();
        this.contents.blt(bitmap, 0, 0, bitmap.width, bitmap.height, x2, y2, Math.floor(bitmap.width * scale), Math.floor(bitmap.height * scale));
    };

    Window_ItemList.prototype.maxCols = function() {
        return NuunItemListImageManager.itemListImageParams(0)?.ItemImgCols ?? 1;
    };

    Window_ItemList.prototype.itemHeight = function() {
        const height = NuunItemListImageManager.itemListImageParams(0)?.ItemRectHeight ?? 0;
        return height > 0 ? height : this.defaultItemHeight();
    };

    Window_Selectable.prototype.defaultItemHeight = function() {
        return (Math.floor(this.innerWidth / this.maxCols()) - this.rowSpacing() * 2); 
    };

    Window_ItemList.prototype.drawItem = function(index) {
        const item = this.itemAt(index);
        if (item) {
            const bitmap = this.getItemBitmap(item);
            const rect = this.itemRect(index);
            if (bitmap) {
                bitmap.addLoadListener(function() {
                    //スロットデータはもう一度取得
                    this.drawItemImg(this.itemAt(index), bitmap, index, rect.x, rect.y, rect.width, rect.height);
                }.bind(this));
            } else {
                this.drawItemImg(item, null, index, rect.x, rect.y, rect.width, rect.height);
            }
        }
    };

    Window_ItemList.prototype.drawItemImg = function(item, bitmap, index, x, y, width, height) {
        this.changePaintOpacity(this.isEnabled(item));
        const padding = this.itemPadding();
        if (bitmap) {
            this.drawItemGraphic(bitmap, x, y, width, height);
        }
        if (this.isItemName()) {
            this.drawItemName(item, x + this.getItemImgNameX(), y + Math.min(this.getItemImgNameY(), height - this.lineHeight() - (padding / 2)), width - padding);
        }
        this.drawItemNumber(item, x + this.getItemImgNumberX(), y + Math.min(this.getItemImgNumberY(), height - this.lineHeight() - (padding / 2)), width - padding);
        this.changePaintOpacity(1);
    };

    Window_ItemList.prototype.drawItemNumber = function(item, x, y, width) {
        if (this.needsNumber()) {
            this.drawText(this.getItemNum(item), x, y, width, "right");
        }
    };

    Window_ItemList.prototype.getItemNum = function(item) {
        return Imported.NUUN_Inventory ? NuunInventoryManager.slotData.num : $gameParty.numItems(item);
    };

    //ショップ

    Window_ShopBuy.prototype.drawItem = function(index) {
        const item = this.itemAt(index);
        if (item) {
            const bitmap = this.getItemBitmap(item);
            const rect = this.itemRect(index);
            if (bitmap) {
                bitmap.addLoadListener(function() {
                    this.drawItemImg(this.itemAt(index), bitmap, index, rect.x, rect.y, rect.width, rect.height);
                }.bind(this));
            } else {
                this.drawItemImg(item, null, index, rect.x, rect.y, rect.width, rect.height);
            }
        }
    };

    Window_ShopBuy.prototype.drawItemImg = function(item, bitmap, index, x, y, width, height) {
        const price = this.price(item);
        const padding = this.itemPadding();
        this.changePaintOpacity(this.isEnabled(item));
        if (bitmap) {
            this.drawItemGraphic(bitmap, x, y, width, height);
        }
        if (this.isItemName()) {
            this.drawItemName(item, x + this.getItemImgNameX(), y + Math.min(this.getItemImgNameY(), height - this.lineHeight() - (padding / 2)), width - padding);
        }
        this.drawText(price, x + this.getItemImgNumberX(), y + Math.min(this.getItemImgNumberY(), height - this.lineHeight() - (padding / 2)), width - padding, "right");
        this.changePaintOpacity(true);
    };

    Window_ShopBuy.prototype.maxCols = function() {
        return NuunItemListImageManager.itemListImageParams(1)?.ItemImgCols ?? 1;
    };

    Window_ShopBuy.prototype.itemHeight = function() {
        const height = NuunItemListImageManager.itemListImageParams(1)?.ItemRectHeight ?? 0;
        return height > 0 ? height : this.defaultItemHeight();
    };

    Window_ShopBuy.prototype.getItemImgNameX = function() {
        return NuunItemListImageManager.itemListImageParams(1)?.ItemNameX ?? 0;
    };

    Window_ShopBuy.prototype.getItemImgNameY = function() {
        return NuunItemListImageManager.itemListImageParams(1)?.ItemNameY ?? 0;
    };

    Window_ShopBuy.prototype.getItemImgNumberX = function() {
        return NuunItemListImageManager.itemListImageParams(1)?.ItemNumberX ?? 0;
    };

    Window_ShopBuy.prototype.getItemImgNumberY = function() {
        return NuunItemListImageManager.itemListImageParams(1)?.ItemNumberY ?? 0;
    };

    Window_ShopBuy.prototype.getItemBitmapX = function() {
        return NuunItemListImageManager.itemListImageParams(1)?.ItemBitmapX ?? -1;
    };

    Window_ShopBuy.prototype.getItemBitmapY = function() {
        return 0;
    };

    Window_ShopSell.prototype.itemHeight = function() {
        const height = NuunItemListImageManager.itemListImageParams(2)?.ItemRectHeight ?? 0;
        return height > 0 ? height : this.defaultItemHeight();
    };

    Window_ShopSell.prototype.maxCols = function() {
        return NuunItemListImageManager.itemListImageParams(2)?.ItemImgCols ?? 1;
    };

    Window_ShopSell.prototype.getItemImgNameX = function() {
        return NuunItemListImageManager.itemListImageParams(2)?.ItemNameX ?? 0;
    };

    Window_ShopSell.prototype.getItemImgNameY = function() {
        return NuunItemListImageManager.itemListImageParams(2)?.ItemNameY ?? 0;
    };

    Window_ShopSell.prototype.getItemImgNumberX = function() {
        return NuunItemListImageManager.itemListImageParams(2)?.ItemNumberX ?? 0;
    };

    Window_ShopSell.prototype.getItemImgNumberY = function() {
        return NuunItemListImageManager.itemListImageParams(2)?.ItemNumberY ?? 0;
    };

    Window_ShopSell.prototype.getItemBitmapX = function() {
        return NuunItemListImageManager.itemListImageParams(2)?.ItemBitmapX ?? -1;
    };

    Window_ShopSell.prototype.getItemBitmapY = function() {
        return 0;
    };

    //装備
    Window_EquipItem.prototype.itemHeight = function() {
        const height = NuunItemListImageManager.itemListImageParams(3)?.ItemRectHeight ?? 0;
        return height > 0 ? height : this.defaultItemHeight();
    };

    Window_EquipItem.prototype.maxCols = function() {
        return NuunItemListImageManager.itemListImageParams(3)?.ItemImgCols ?? 1;
    };

    Window_EquipItem.prototype.getItemImgNameX = function() {
        return NuunItemListImageManager.itemListImageParams(3)?.ItemNameX ?? 0;
    };

    Window_EquipItem.prototype.getItemImgNameY = function() {
        return NuunItemListImageManager.itemListImageParams(3)?.ItemNameY ?? 0;
    };

    Window_EquipItem.prototype.getItemImgNumberX = function() {
        return NuunItemListImageManager.itemListImageParams(3)?.ItemNumberX ?? 0;
    };

    Window_EquipItem.prototype.getItemImgNumberY = function() {
        return NuunItemListImageManager.itemListImageParams(3)?.ItemNumberY ?? 0;
    };

    Window_EquipItem.prototype.getItemBitmapX = function() {
        return NuunItemListImageManager.itemListImageParams(3)?.ItemBitmapX ?? -1;
    };

    Window_EquipItem.prototype.getItemBitmapY = function() {
        return 0;
    };

    //戦闘
    Window_BattleItem.prototype.itemHeight = function() {
        const height = NuunItemListImageManager.itemListImageParams(4)?.ItemRectHeight ?? 0;
        return height > 0 ? height : this.defaultItemHeight();
    };

    Window_BattleItem.prototype.maxCols = function() {
        return NuunItemListImageManager.itemListImageParams(4)?.ItemImgCols ?? 1;
    };

    Window_BattleItem.prototype.getItemImgNameX = function() {
        return NuunItemListImageManager.itemListImageParams(4)?.ItemNameX ?? 0;
    };

    Window_BattleItem.prototype.getItemImgNameY = function() {
        return NuunItemListImageManager.itemListImageParams(4)?.ItemNameY ?? 0;
    };

    Window_BattleItem.prototype.getItemImgNumberX = function() {
        return NuunItemListImageManager.itemListImageParams(4)?.ItemNumberX ?? 0;
    };

    Window_BattleItem.prototype.getItemImgNumberY = function() {
        return NuunItemListImageManager.itemListImageParams(4)?.ItemNumberY ?? 0;
    };

    Window_BattleItem.prototype.getItemBitmapX = function() {
        return NuunItemListImageManager.itemListImageParams(4)?.ItemBitmapX ?? -1;
    };

    Window_BattleItem.prototype.getItemBitmapY = function() {
        return 0;
    };


})();