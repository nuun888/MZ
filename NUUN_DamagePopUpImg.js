/*:-----------------------------------------------------------------------------------
 * NUUN_DamagePopUpImg.js
 * 
 * Copyright (C) 2021 NUUN
 * -------------------------------------------------------------------------------------
 */ 
/*:
 * @target MZ
 * @plugindesc Damage popup image
 * @author NUUN
 * @version 1.2.0
 * @orderBefore NUUN_DamagePopUpSimulDisplay
 *            
 * @help
 * Change the damage popup to the same specifications as Maker MV. (Displays images instead of text)
 * The material standard must be a height that is divisible by the number set for the vertical divisions. There is no specification for the width.
 * If adding a TP popup (for damage, recovery), set the vertical divisions to 7.
 * Image index numbers start at 0 from the top.
 * You must own RPG Maker MV to use its damage popup image "Damage.png".
 * 
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, or authorized retailers.
 * 
 * log
 * 12/18/2026 Ver.1.2.0
 * Changed the specifications so that the plugin can run without NUUN_Base.
 * Added the ability to specify the damage popup image using a variable.
 * 4/9/2026 Ver.1.1.3
 * Fixed an issue where the number of vertical divisions was fixed at 5.
 * 5/24/2025 Ver.1.1.2
 * Change display language other than Japanese to English.
 * 3/27/2022 Ver.1.1.1
 * Fixed an issue where the image index of the damage popup was misaligned.
 * 1/8/2022 Ver.1.1.0
 * Modified to allow more types of images to be assigned.
 * Modified to allow specifying the index number of each popup image.
 * 7/22/2021 Ver.1.0.0
 * First Edition
 * 
 * @param PopUpDamageImg
 * @desc Specify the file name of the damage image.
 * @text Damage image
 * @type file[]
 * @dir img/
 * @default 
 * 
 * @param BitmapBaseRows
 * @desc Number of vertical divisions of the image
 * @text Number of vertical divisions
 * @type number
 * @default 5
 * @min 1
 * 
 * @param HPDamageBaseRow
 * @desc HP Damage Popup Image Index
 * @text HP Damage Image Index
 * @type number
 * @default 0
 * @min 0
 * 
 * @param HPRecoveryBaseRow
 * @desc HP Recovery Popup Image Index
 * @text HP Recovery Image Index
 * @type number
 * @default 1
 * @min 0
 * 
 * @param MPDamageBaseRow
 * @desc MP Damage Popup Image Index
 * @text MP Damage Image Index
 * @type number
 * @default 2
 * @min 0
 * 
 * @param MPRecoveryBaseRow
 * @desc MP recovery popup image index
 * @text MP Recovery Image Index
 * @type number
 * @default 3
 * @min 0
 * 
 * @param TPDamageBaseRow
 * @desc TP Damage Popup Image Index
 * @text TP Damage Image Index
 * @type number
 * @default 0
 * @min 0
 * 
 * @param TPRecoveryBaseRow
 * @desc TP recovery popup image index
 * @text TP Recovery Image Index
 * @type number
 * @default 1
 * @min 0
 * 
 * @param MissBaseRow
 * @desc Image index for failure popup
 * @text Image index on failure
 * @type number
 * @default 4
 * @min 0
 * 
 * @param PopUpDamageImgVariable
 * @text Damage image variable
 * @desc Variable for the damage image list number. If unset (0), uses the first image.
 * @type variable
 * @default 0
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc ダメージポップアップ画像化
 * @author NUUN
 * @version 1.2.0
 * @orderBefore NUUN_DamagePopUpSimulDisplay
 *            
 * @help
 * ダメージポップアップをツクールMVと同じ仕様に変更します。（文字ではなく画像で表示）
 * 素材規格は縦分割数で設定した数値で割り切れる高さにしてください。横幅は指定はありません。
 * TP用のポップアップ（ダメージ用、回復用）を追加する場合は縦分割数を7にしてください。
 * 画像のインデックス番号は一番上から0で始まります。
 * なおツクールMVのダメージポップアップ画像「Damage.png」を使用するにはのツクールMVが必要です。
 * 
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 更新履歴
 * 2026/12/18 Ver 1.2.0
 * NUUN_Baseなしで実行できるように仕様を変更。
 * ダメージポップアップに使用する画像を変数で指定できる機能を追加。
 * 2026/4/9 Ver 1.1.3
 * 縦分割数が5で固定されていた問題を修正。
 * 2025/5/24 Ver 1.1.2
 * 英語対応。
 * 2022/3/27 Ver 1.1.1
 * ダメージポップアップのイメージインデックスがずれる問題を修正。
 * 2022/1/8 Ver 1.1.0
 * 割り当てられる画像の種類を増やせるように修正。
 * 各ポップアップ画像のインデックス番号を指定できるように修正。
 * 2021/7/22 Ver 1.0.0
 * 初版
 * 
 * @param PopUpDamageImg
 * @desc ダメージ画像のファイル名を指定します。
 * @text ダメージ画像
 * @type file[]
 * @dir img/
 * @default 
 * 
 * @param BitmapBaseRows
 * @desc 画像の縦の分割数
 * @text 縦分割数
 * @type number
 * @default 5
 * @min 1
 * 
 * @param HPDamageBaseRow
 * @desc HPダメージのポップアップの画像インデックス
 * @text HPダメージ画像インデックス
 * @type number
 * @default 0
 * @min 0
 * 
 * @param HPRecoveryBaseRow
 * @desc HP回復のポップアップの画像インデックス
 * @text HP回復画像インデックス
 * @type number
 * @default 1
 * @min 0
 * 
 * @param MPDamageBaseRow
 * @desc MPダメージのポップアップの画像インデックス
 * @text MPダメージ画像インデックス
 * @type number
 * @default 2
 * @min 0
 * 
 * @param MPRecoveryBaseRow
 * @desc MP回復のポップアップの画像インデックス
 * @text MP回復画像インデックス
 * @type number
 * @default 3
 * @min 0
 * 
 * @param TPDamageBaseRow
 * @desc TPダメージのポップアップの画像インデックス
 * @text TPダメージ画像インデックス
 * @type number
 * @default 0
 * @min 0
 * 
 * @param TPRecoveryBaseRow
 * @desc TP回復のポップアップの画像インデックス
 * @text TP回復画像インデックス
 * @type number
 * @default 1
 * @min 0
 * 
 * @param MissBaseRow
 * @desc 失敗時のポップアップの画像インデックス
 * @text 失敗時画像インデックス
 * @type number
 * @default 4
 * @min 0
 * 
 * @param PopUpDamageImgVariable
 * @text ダメージ画像指定変数
 * @desc 使用するダメージ画像のリスト番号を指定する変数を設定します。未指定(0)の場合はリストの1番目の画像を使用します。
 * @type variable
 * @default 0
 * 
 */

var Imported = Imported || {};
Imported.NUUN_DamagePopUpImg = true;

(() => {
    class Nuun_PluginParams_DamagePopUpImg {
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
                const log = "Please update the core script to version 1.3.2 or later.";
                throw ["ParameterError", log];
            }
        }
    };

    window.Nuun_PluginParams_DamagePopUpImg = Nuun_PluginParams_DamagePopUpImg;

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

    const params = Nuun_PluginParams_DamagePopUpImg.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunDamagePopUpImgManager() {
        throw new Error("This is a static class");
    }

    window.NuunDamagePopUpImgManager = NuunDamagePopUpImgManager;

    NuunDamagePopUpImgManager.params = function(code) {
        switch (code) {
            case 0:
                return params.PopUpDamageImg || [];
            case 1:
                return params.BitmapBaseRows || 5;
            case 2:
                return params.HPDamageBaseRow;
            case 3:
                return params.HPRecoveryBaseRow;
            case 4:
                return params.MPDamageBaseRow;
            case 5:
                return params.MPRecoveryBaseRow;
            case 6:
                return params.TPDamageBaseRow;
            case 7:
                return params.TPRecoveryBaseRow;
            case 8:
                return params.MissBaseRow;
            case 10:
                return params.PopUpDamageImgVariable || 0;
        }
    };

    NuunDamagePopUpImgManager.popUpDamageImg = function() {
        if (this.params(10) === 0) return this.params(0)[0];
        const imags = this.params(0);
        return imags[$gameVariables.value(this.params(10)) - 1];
    };

    NuunDamagePopUpImgManager.loadPopUpDamageImg = function() {
        const image = this.popUpDamageImg();
        return !!image ? this.loadPictures(image) : null
    };

    NuunDamagePopUpImgManager.allLoadPopUpDamageImg = function() {
        const images = this.params(0);
        for (const image of images) {
            if (!!image) {
                this.loadPictures(image)
            }
        }
    };

    NuunDamagePopUpImgManager.loadPictures = function(filename) {
        return ImageManager.loadBitmap("img/", filename);
    };

    const _Scene_Boot_loadSystemImages = Scene_Boot.prototype.loadSystemImages;
    Scene_Boot.prototype.loadSystemImages = function() {
        _Scene_Boot_loadSystemImages.call(this);
        NuunDamagePopUpImgManager.allLoadPopUpDamageImg();
    };

    const _Sprite_Damage_initialize = Sprite_Damage.prototype.initialize;
    Sprite_Damage.prototype.initialize = function() {
        _Sprite_Damage_initialize.call(this);
        if (this.constructor === Sprite_Damage) {
            this._damageBitmap = NuunDamagePopUpImgManager.loadPopUpDamageImg();
        }
        this._baseRow = 0;
        this._statusType = null;
    };

    Sprite_Damage.prototype.digitWidth = function() {
        return this._damageBitmap ? this._damageBitmap.width / 10 : 0;
    };

    Sprite_Damage.prototype.digitHeight = function() {
        return this._damageBitmap ? this._damageBitmap.height / NuunDamagePopUpImgManager.params(1) : 0;
    };

    const _Sprite_Damage_createBitmap = Sprite_Damage.prototype.createBitmap;
    Sprite_Damage.prototype.createBitmap = function(width, height) {
        if (!!this._damageBitmap) {
            return this._damageBitmap;
        } else {
            return _Sprite_Damage_createBitmap.apply(this, arguments);
        }
    };

    Sprite_Damage.prototype.destroy = function(options) {//再定義
        for (const child of this.children) {
            if (child.bitmap && !child.bitmap._image) {
                child.bitmap.destroy();
            }
        }
        Sprite.prototype.destroy.apply(this, arguments);
    };

    const _Sprite_Damage_setup = Sprite_Damage.prototype.setup;
    Sprite_Damage.prototype.setup = function(target) {
        const result = target.result();
        this._statusType = null;
        if (result.missed || result.evaded) {
            this._statusType = 'miss';
        } else if (result.hpAffected) {
            this._statusType = 'hp';
        } else if (result.mpDamage !== 0) {
            this._statusType = 'mp';
        } else if (result.tpDamage !== 0) {
            this._statusType = 'tp';
        }
        _Sprite_Damage_setup.apply(this, arguments);
    };

    const _Sprite_Damage_createMiss = Sprite_Damage.prototype.createMiss;
    Sprite_Damage.prototype.createMiss = function() {
        if (this._damageBitmap) {
            const w = this.digitWidth();
            const h = this.digitHeight();
            const sprite = this.createChildSprite();
            sprite.setFrame(0, NuunDamagePopUpImgManager.params(8) * h, 4 * w, h);
            sprite.dy = 0;
        } else {
            _Sprite_Damage_createMiss.apply(this, arguments);
        }
    };

    const _Sprite_Damage_createDigits = Sprite_Damage.prototype.createDigits;
    Sprite_Damage.prototype.createDigits = function(value) {
        if (this._damageBitmap) {
            const string = Math.abs(value).toString();
            const row = this.getBaseRow(value);
            const w = this.digitWidth();
            const h = this.digitHeight();
            for (var i = 0; i < string.length; i++) {
                const sprite = this.createChildSprite();
                const n = Number(string[i]);
                sprite.setFrame(n * w, row * h, w, h);
                sprite.x = (i - (string.length - 1) / 2) * w;
                sprite.dy = -i;
            }
        } else {
            _Sprite_Damage_createDigits.apply(this, arguments);
        }
    };

    Sprite_Damage.prototype.getBaseRow = function(value) {
        if (this._statusType === 'hp') {
        return value >= 0 ? NuunDamagePopUpImgManager.params(2) : NuunDamagePopUpImgManager.params(3);
        } if (this._statusType === 'mp') {
        return value >= 0 ? NuunDamagePopUpImgManager.params(4) : NuunDamagePopUpImgManager.params(5);
        } else if (this._statusType === 'tp') {
        return value >= 0 ? NuunDamagePopUpImgManager.params(6) : NuunDamagePopUpImgManager.params(7);
        } else {
        return value >= 0 ? 0 : 1;
        }
    };


})();