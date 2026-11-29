/*:-----------------------------------------------------------------------------------
 * NUUN_ContinuationItemWindowCommon.js
 * 
 * Copyright (C) 2023 NUUN
 * -------------------------------------------------------------------------------------
 */
/*:
 * @target MZ
 * @plugindesc Item, skill use effect common event execution screen continuation
 * @author NUUN
 * @version 1.2.0
 * 
 * @help
 * Items that perform common events with use effects, prevent the screen from closing when using skills.
 * Set the common event ID that does not close the screen with the use effect in "Screen continuation common event" of the plug-in parameter. Multiple common events can be set.
 * When a common event not on the list is executed with a use effect, the screen closes normally.
 * 
 * Item Notes
 * <CommonContinuation>: This item will not close the window even if a common event is executed.
 * 
 * Specification
 * Waiting for event commands is not supported.
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, the official forum, or authorized retailers.
 * 
 * Log
 * 11/29/2026 Ver.1.2.0
 * Changed the plugin to work without NUUN_Base.
 * 7/27/2024 Ver.1.1.0
 * Added a function that allows you to set an item that will not close the menu even when a common event is executed from a specified item.
 * 7/11/2023 Ver.1.0.1
 * Processing fixes.
 * 7/9/2023 Ver.1.0.0
 * First edition.
 * 
 * @param SceneContinuationCommonEvent
 * @desc Specifies the ID of the common event that does not close the screen.
 * @text Screen continuation common event
 * @type common_event[]
 * @default 
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc アイテム、スキルの使用効果でコモンイベント実行で画面を閉じない
 * @author NUUN
 * @version 1.2.0
 * 
 * @help
 * 使用効果でコモンイベントを実行するアイテム、スキルを使用したときに画面を閉じないようにします。
 * プラグインパラメータの画面継続コモンイベントで使用効果で画面を閉じないコモンイベントIDを設定します。コモンイベントは複数設定できます。
 * リストにないコモンイベントが使用効果で実行されたときは、通常通り画面が閉じます。
 * 
 * アイテムのメモ欄
 * <CommonContinuation>:このアイテムはコモンイベントを実行してもウィンドウが閉じなくなります。
 * 
 * 仕様
 * イベントコマンドのウエイトは非対応です。
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、公式フォーラム、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 更新履歴
 * 2026/11/29 Ver.1.2.0
 * NUUN_Baseなしで実行できるように仕様を変更。
 * 2024/7/27 Ver.1.1.0
 * 指定のアイテムから実行したコモンイベントでもメニューを閉じないアイテムを設定できる機能を追加。
 * 2023/7/11 Ver.1.0.1
 * 処理の修正。
 * 2023/7/9 Ver.1.0.0
 * 初版
 * 
 * @param SceneContinuationCommonEvent
 * @desc 画面を閉じないコモンイベントのIDを指定します。
 * @text 画面継続コモンイベント
 * @type common_event[]
 * @default 
 * 
 */

var Imported = Imported || {};
Imported.NUUN_ContinuationItemWindowCommon = true;

(() => {
    class Nuun_PluginParams_ContinuationItemWindowCommon {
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
                const log = "Please update the core script to version 1.6.0 or later.";
                throw ["ParameterError", log];
            }
        }
    };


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

    const params = Nuun_PluginParams_ContinuationItemWindowCommon.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunContinuationItemWindowCommonManager() {
        throw new Error("This is a static class");
    }

    NuunContinuationItemWindowCommonManager.params = function(code) {
        switch (code) {
            case 0:
                return params.SceneContinuationCommonEvent || [];  
        }
    };

    const _Scene_ItemBase_checkCommonEvent = Scene_ItemBase.prototype.checkCommonEvent;
    Scene_ItemBase.prototype.checkCommonEvent = function() {
        if ($gameTemp.isCommonEventReserved()) {
            for (let index = 0; index < $gameTemp._commonEventQueue.length;) {
                const commonEventId = $gameTemp._commonEventQueue[index];
                if (this.isContinuationCommonEvent(commonEventId)) {
                    this.continuationCommonEvent(commonEventId, index);
                } else {
                    index++;
                }
            }
            this._itemInterpreter = null;
        }
        _Scene_ItemBase_checkCommonEvent.apply(this, arguments);
    };

    Scene_ItemBase.prototype.continuationCommonEvent = function(commonEventId, index) {
        if (!this._itemInterpreter) {
            this._itemInterpreter = new Game_Interpreter();
        }
        $gameTemp._commonEventQueue.splice(index, 1);
        const commonEvent = $dataCommonEvents[commonEventId];
        if (commonEvent) {
            this._itemInterpreter.setup(commonEvent.list);
            this._itemInterpreter.update();
        }
    };

    Scene_ItemBase.prototype.isContinuationCommonEvent = function(commonEventId) {
        const item = this.item();
        return (item && item.meta.CommonContinuation) || NuunContinuationItemWindowCommonManager.params(0).some(id => id === commonEventId);
    };

})();