/*:-----------------------------------------------------------------------------------
 * NUUN_RandomItems.js
 * 
 * Copyright (C) 2020 NUUN
 * -------------------------------------------------------------------------------------
 * 
 */
/*:
 * @target MZ
 * @plugindesc Random get items and money
 * @author NUUN
 * @version 1.4.1
 * 
 * @help
 * Randomly obtain items and money from the specified entries based on their assigned weights.
 * 
 * Random item settings are set from the plugin command.
 * Items, weapons, armor, money, and common events can be set as random targets.
 * If a common event is set, the specified common event will be called upon acquisition.
 * The list ID, item name, icon index and weight of the acquired item can be assigned to variables.
 * Common events are assigned common event IDs instead of item names. Not assigned icon index.
 * Money is displayed by the amount obtained instead of the item name.
 * The conditional expression becomes a lottery target when the specified conditions are met. 
 * Enter the evaluation expression (java script code) for the conditional expression.
 * The amount of money to obtain can be specified as a numeric value or a JavaScript expression.
 * Examples:
 * 1000: Obtain 1000 gold.
 * Math.randomInt(1000): Randomly obtain 0 to 999 gold.
 * Math.randomInt(1000) + 1: Randomly obtain 1 to 1000 gold.
 * v[1]: Obtain an amount of gold equal to the value of game variable ID 1.
 * 
 * Message when item is acquired.
 * %1: Item name
 * %2: Item icon
 * Message when getting money
 * %1: money
 * %2: MoneyIconID
 * %3: currency unit
 * 
 * If you are using a plugin that retrieves items or displays messages with plugin parameters, set the retrieval list ID variable and make various settings such as branch conditions.
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, the official forum, or authorized retailers.
 * 
 * Log
 * 12/26/2026 Ver.1.4.1
 * Added support for referencing game variables using v in JavaScript expressions.
 * 12/12/2026 Ver.1.4.0
 * Changed the specifications to allow the plugin to run without NUUN_Base.
 * Fixed an issue where the list ID of the selected entry was not retrieved correctly when entries were excluded from the lottery by conditional expressions.
 * Changed the specifications to allow the amount of money obtained to be specified using a JavaScript expression.
 * 3/24/2023 Ver.1.3.3
 * Fixed the problem that an error occurs with NUUN_Base Ver.1.6.4 or later.
 * 12/9/2022 Ver.1.3.2
 * Added a function that can set a conditional expression for the random acquisition target.
 * 12/8/2022 Ver.1.3.1
 * Changed the Type of icon specified plug-in parameter to icon. (Ver.1.6.0 or later)
 * 11/12/2022 Ver.1.3.0
 * Change message format.
 * Changed the display in languages other than Japanese to English.
 * 4/4/2021 Ver.1.2.2
 * Added a function to get the icon ID and store it in a variable when you get money in the plugin command.
 * 2/25/2021 Ver.1.2.1
 * Fixed to update the map only once when assigning game variables.
 * 2/25/2021 Ver.1.2.0
 * Added function to assign item name, icon index and weight to variables.
 * Fixed the problem that the list ID is not assigned to the variable when getting the item.
 * 12/15/2020 Ver.1.1.0
 * ”MOG_TreasurePopup” supported.
 * 11/22/2020 Ver.1.0.0
 * first edition.
 * 
 * @command ItemList
 * @desc Specifies the item to get randomly.
 * @arg list
 * @text Random item
 * @type struct<randomList>[]
 * 
 * @param GetTextMessage
 * @text Default message when getting
 * @desc Default message on fetch.
 * @type string
 * @default You got \i[%2]%1!
 * 
 * @param GetGoldMessage
 * @text Default message when getting money
 * @desc Default message when getting money.
 * @type string
 * @default Got %1%3!
 * 
 * @param GetItemMessage
 * @desc Show message window when fetching.
 * @text Message window display
 * @type boolean
 * @default true
 * 
 * @param CommonListIdVar
 * @desc A variable that stores the list ID when retrieving.
 * @text Acquisition list ID variableId
 * @type variable
 * @default 0
 * 
 * @param ItemNameVar
 * @desc A variable that stores the retrieved item name.
 * @text Acquisition item name variableId
 * @type variable
 * @default 0
 * 
 * @param ItemIconIDVar
 * @desc A variable that stores the icon ID of the acquired item.
 * @text Acquisition item icon ID variableId
 * @type variable
 * @default 0
 * 
 * @param WeightVar
 * @desc A variable that stores the weight of the acquired item.
 * @text Acquisition item weight variableId
 * @type variable
 * @default 0
 * 
 */ 
/*~struct~randomList:
 * @param itemType
 * @text Acquisition item ID
 * @desc ID of the item that can be acquired.
 * @type select
 * @option Item(1)(6)(7)(8)(9)
 * @value 0
 * @option Weapon(2)(6)(7)(8)(9)
 * @value 1
 * @option Armor(3)(6)(7)(8)(9)
 * @value 2
 * @option Money(4)(6)(7)(8)(9)
 * @value 3
 * @option Common event(5)(6)(9)
 * @value 10
 * @default 0
 * 
 * @param ItemId
 * @text Acquired item(1)
 * @desc Items that can be acquired.
 * @type item
 * 
 * @param WeaponId
 * @text Acquired weapons(2)
 * @desc Weapons that can be acquired.
 * @type weapon
 * 
 * @param ArmorId
 * @text Acquired armor(3)
 * @desc Armor that can be acquired.
 * @type armor
 * 
 * @param GainMoney
 * @text Acquired money(4)
 * @desc Specify the amount of money to obtain. JavaScript expressions can also be used.
 * @type string
 * @default 
 * 
 * @param Common
 * @text Common event(5)
 * @desc Open a common event.
 * @type common_event
 * @default 0
 * 
 * @param weight
 * @text weight(6)
 * @desc weight.
 * @type number
 * @default 1
 * 
 * @param Cond
 * @text conditional expression(9)
 * @desc Fill in the conditions.
 * @type combo
 * @option '$gameVariables.value(0);//ゲーム変数'
 * @option '$gameSwitches.value(0);//スイッチ'
 * @default 
 * 
 * @param GetText
 * @text Acquisition message(7)
 * @desc message when retrieving.
 * @type string
 * 
 * @param MoneyIconID
 * @desc Icon ID when getting money.
 * @text Money acquisition icon ID.(8)
 * @type icon
 * @default 0
 */
/*:ja
 * @target MZ
 * @plugindesc アイテム、お金のランダム入手
 * @author NUUN
 * @version 1.4.1
 * 
 * @help
 * 指定した抽選対象から、設定された重みに応じてアイテムやお金をランダムに入手できます。
 * 
 * ランダムアイテムの設定はプラグインコマンドから設定します。
 * ランダムに取得できる対象は、アイテム、武器、防具、お金、コモンイベントが設定できます。
 * コモンイベントを設定した場合は、取得時に指定のコモンイベントが呼び出されます。
 * 取得したアイテムのリストID、アイテム名、アイコンインデックス、重みを変数に代入できます。
 * コモンイベントはアイテム名ではなくコモンイベントIDが代入されます。アイコンインデックスは代入されません。
 * お金はアイテム名ではなく取得した金額で表示されます。
 * 条件式は、指定の条件が一致したときに抽選対象になります。条件式は評価式(java script code)を入力します。
 * 取得金額は数値またはJavaScriptの評価式で指定できます。
 * 例
 * 記入例
 * 1000：1000ゴールドを獲得
 * Math.randomInt(1000)：0～999ゴールドをランダムに獲得
 * Math.randomInt(1000) + 1：1～1000ゴールドをランダムに獲得
 * v[1]：ゲーム変数ID1の値に応じた金額を獲得
 * 
 * アイテム取得時のメッセージ
 * %1:アイテム名
 * %2:アイテムアイコン
 * お金取得時のメッセージ
 * %1:金額
 * %2:お金取得時アイコンID
 * %3:通貨単位
 * 
 * プラグインパラメータでアイテムを取得やメッセージを表示するプラグインをご使用の場合は、
 * 取得リストID変数を設定して分岐条件などで各種設定をしてください。
 * 
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、公式フォーラム、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 更新履歴
 * 2026/12/26 Ver.1.4.1
 * JavaScript式でゲーム変数を参照する際に、vを使用する機能を追加しました。
 * 2026/12/12 Ver.1.4.0
 * NUUN_Baseなしで実行できるように仕様を変更。
 * 条件式によって抽選対象が除外された際に、当選した項目のリストIDが正しく取得されない問題を修正。
 * 獲得金額をJavascriptで記入できるように仕様変更。
 * 2023/3/23 Ver.1.3.3
 * NUUN_Base Ver.1.6.4以降でエラーが出る問題を修正。
 * 2022/12/9 Ver.1.3.2
 * ランダム取得対象に条件式を設定できる機能を追加。
 * 2022/12/8 Ver.1.3.1
 * アイコン指定のプラグインパラメータのTypeをiconに変更。(Ver.1.6.0以降)
 * 2022/11/12 Ver.1.3.0
 * メッセージのフォーマットを変更。
 * 日本語以外での表示を英語表示に変更。
 * 2021/4/4 Ver.1.2.2
 * プラグインコマンドにお金を入手したときにアイコンIDを取得し変数に格納できる機能を追加しました。
 * 2021/2/25 Ver.1.2.1
 * ゲーム変数代入時のマップ更新を１度しか行わないようにに修正。
 * 2021/2/25 Ver.1.2.0
 * 変数にアイテム名、アイコンインデックス、重みを代入する機能を追加。
 * アイテムを取得するときに変数にリストIDが代入されない問題を修正。
 * 2020/12/15 Ver.1.1.0
 * MOG_TreasurePopup対応。
 * 2020/11/22 Ver.1.0.0
 * 初版
 * 
 * @command ItemList
 * @desc ランダムに取得するアイテムを指定します。
 * @arg list
 * @text ランダムアイテム
 * @type struct<randomList>[]
 * 
 * @param GetTextMessage
 * @text アイテム取得時のデフォルトメッセージ
 * @desc アイテム取得時のデフォルトメッセージ。
 * @type string
 * @default \i[%2]%1を手に入れた！
 * 
 * @param GetGoldMessage
 * @text お金取得時のデフォルトメッセージ
 * @desc お金時のデフォルトメッセージ。
 * @type string
 * @default %1%3を手に入れた！
 * 
 * @param GetItemMessage
 * @desc 取得時にメッセージウィンドウを表示する。
 * @text メッセージウィンドウ表示
 * @type boolean
 * @default true
 * 
 * @param CommonListIdVar
 * @desc 取得時のリストIDを格納する変数。
 * @text 取得リストID変数
 * @type variable
 * @default 0
 * 
 * @param ItemNameVar
 * @desc 取得アイテム名を格納する変数。
 * @text 取得アイテム名変数
 * @type variable
 * @default 0
 * 
 * @param ItemIconIDVar
 * @desc 取得アイテムのアイコンIDを格納する変数。
 * @text 取得アイテムアイコンID変数
 * @type variable
 * @default 0
 * 
 * @param WeightVar
 * @desc 取得アイテムの重みを格納する変数。
 * @text 取得アイテム重み変数
 * @type variable
 * @default 0
 * 
 */ 
/*~struct~randomList:ja
 * @param itemType
 * @text 取得アイテムのID
 * @desc 取得できるアイテムのID。
 * @type select
 * @option アイテム(1)(6)(7)(8)(9)
 * @value 0
 * @option 武器(2)(6)(7)(8)(9)
 * @value 1
 * @option 防具(3)(6)(7)(8)(9)
 * @value 2
 * @option 金額(4)(6)(7)(8)(9)
 * @value 3
 * @option コモンイベント(5)(6)(9)
 * @value 10
 * @default 0
 * 
 * @param ItemId
 * @text 取得アイテム(1)
 * @desc 取得できるアイテム。
 * @type item
 * @default 0
 * 
 * @param WeaponId
 * @text 取得武器(2)
 * @desc 取得できる武器。
 * @type weapon
 * @default 0
 * 
 * @param ArmorId
 * @text 取得防具(3)
 * @desc 取得できる防具。
 * @type armor
 * @default 0
 * 
 * @param GainMoney
 * @text 取得金額(4)
 * @desc 取得する金額を指定します。JavaScriptの評価式も指定できます。
 * @type string
 * @default 
 * 
 * @param Common
 * @text コモンイベント(5)
 * @desc コモンイベントを開きます。
 * @type common_event
 * @default 0
 * 
 * @param weight
 * @text 重み(6)
 * @desc 重み。
 * @type number
 * @default 1
 * 
 * @param Cond
 * @text 条件式(9)
 * @desc 条件を記入します。
 * @type combo
 * @option '$gameVariables.value(0);//ゲーム変数'
 * @option '$gameSwitches.value(0);//スイッチ'
 * @default 
 * 
 * @param GetText
 * @text 取得時メッセージ(7)
 * @desc 取得時のメッセージ。
 * @type string
 * 
 * @param MoneyIconID
 * @desc お金取得時のアイコンID。
 * @text お金取得時アイコンID(8)
 * @type icon
 * @default 0
 */
var Imported = Imported || {};
Imported.NUUN_RandomItems = true;

(() => {
    class Nuun_PluginParams_RandomItems {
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

    window.Nuun_PluginParams_RandomItems = Nuun_PluginParams_RandomItems;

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

    const params = Nuun_PluginParams_RandomItems.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunRandomItemsManager() {
        throw new Error("This is a static class");
    }

    window.NuunRandomItemsManager = NuunRandomItemsManager;

    NuunRandomItemsManager.eventId = 0;

    NuunRandomItemsManager.structureData = function(params){
        return JSON.parse(JSON.stringify(params, function(key, value) {
            try {
                return JSON.parse(value);
            } catch (e) {
                return NuunRandomItemsManager.getEvalCode(value);
            }
        }));
    };

    NuunRandomItemsManager.getEvalCode = function(code) {
        if (isNaN(code)) {
            if (!code) {
                return null;
            }
            return this.stringCode(code);
        } else {
            return String(code);
        }
    };

    NuunRandomItemsManager.stringCode = function(code){
        try {
            if (code.indexOf("'") === 0 || code.indexOf('"') === 0) {
                return eval(code);//'または"を外す。
            }
            return !!code ? String(code) : null;
        } catch (e) {
            return code;
        }
    };

    NuunRandomItemsManager.randomItemsParams = function(code) {
        switch (code) {
            case 0:
                return params.GetTextMessage || "";
            case 1:
                return params.GetGoldMessage || "";
            case 2:
                return params.GetItemMessage;
            case 3:
                return params.CommonListIdVar || 0;
            case 4:
                return params.ItemNameVar || 0;
            case 5:
                return params.ItemIconIDVar || 0;
            case 6:
                return params.WeightVar || 0;
        }
    };

    NuunRandomItemsManager.getEvalData = function(code) {
        if (Number.isFinite(Number(code))) {
            return Number(code);//数値なら
        } else {
            try {
                const v = $gameVariables._data;
                const value = eval(code);
                return Number.isFinite(value) ? value : 0;
            } catch (error) {
                return 0;
            }
        }
    };

    NuunRandomItemsManager.setRandomItemData = function(varId, data) {
        $gameVariables.setValueInRandomItem(varId, data);
    };

    PluginManager.registerCommand(pluginName, 'ItemList', args => {
        $gameParty.randomItems(args);
    });

    const _Game_Interpreter_command357 = Game_Interpreter.prototype.command357;
    Game_Interpreter.prototype.command357 = function(params) {
        if (params[0] === "NUUN_RandomItems") {
            NuunRandomItemsManager.eventId = this._eventId;
        }
        return _Game_Interpreter_command357.apply(this, arguments);
    };

    Game_Party.prototype.randomItems = function(args) {
        const list = NuunRandomItemsManager.structureData(args.list) || [];
        $gameVariables.setValue(NuunRandomItemsManager.randomItemsParams(3), 0);
        if (list) {
            const data = list.filter(a => !a.Cond || (a.Cond && eval(a.Cond)));
            if (data.length > 0) {
                const itemData = this.randomItemList(list, data);
                if (!!itemData) {
                    const interpreter = new Game_Interpreter();
                    interpreter.clear();
                    interpreter._eventId = NuunRandomItemsManager.eventId;//MOG_TreasurePopup対応のため
                    NuunRandomItemsManager.eventId = 0;
                    if(itemData.itemType === "common") {
                        $gameTemp.reserveCommonEvent(itemData.deta);
                        return this;
                    } else if(itemData.itemType === "money") {
                        interpreter.command125([0, 0, itemData.deta]);
                    } else if(itemData.itemType === "item"){
                        interpreter.command126([itemData.deta.id, 0, 0, 1]);
                    } else if(itemData.itemType === "weapon"){
                        interpreter.command127([itemData.deta.id, 0, 0, 1]);
                    } else {
                        interpreter.command128([itemData.deta.id, 0, 0, 1]);
                    }
                    this.itemNameVal(itemData);
                    return;
                };
            }
        }
        
        NuunRandomItemsManager.eventId = 0;
    };

    Game_Party.prototype.itemNameVal = function(itemDeta) {
        let text = '';
        if(NuunRandomItemsManager.randomItemsParams(2)) {
            if(itemDeta.itemType === "money") {
                text = itemDeta.text ? itemDeta.text : NuunRandomItemsManager.randomItemsParams(1);
                text = text.format(itemDeta.deta, itemDeta.iconId, TextManager.currencyUnit);
            } else {
                text = itemDeta.text ? itemDeta.text : NuunRandomItemsManager.randomItemsParams(0);
                text = text.format(itemDeta.deta.name, itemDeta.deta.iconIndex);
            }
            $gameMessage.newPage();
            $gameMessage.add(text);
        }
    };

    Game_Party.prototype.randomItemList = function(list, data) {
        let weightSum = 0;
        let probability = 0.0;
        let getItem = null;
        data.forEach(item => {
            weightSum += item.weight;
        });
        if (weightSum <= 0) return null;
        const value = Math.random() * weightSum;
        let i = 0;
            while(data.length > i){
                probability += data[i].weight;
                if (probability > value){
                    const index = list.indexOf(data[i]);
                    if(data[i].itemType === 0 && $dataItems[data[i].ItemId]){
                        getItem = {itemType: "item", deta: $dataItems[data[i].ItemId], text: data[i].GetText};
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(4), $dataItems[data[i].ItemId].name);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(5), $dataItems[data[i].ItemId].iconIndex);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(6), data[i].weight);
                        $gameVariables.setValue(NuunRandomItemsManager.randomItemsParams(3), index + 1);
                        break;
                    } else if(data[i].itemType === 1 && $dataWeapons[data[i].WeaponId]){
                        getItem = {itemType: "weapon", deta: $dataWeapons[data[i].WeaponId], text: data[i].GetText};
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(4), $dataWeapons[data[i].WeaponId].name);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(5), $dataWeapons[data[i].WeaponId].iconIndex);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(6), data[i].weight);
                        $gameVariables.setValue(NuunRandomItemsManager.randomItemsParams(3), index + 1);
                        break;
                    } else if (data[i].itemType === 2 && $dataArmors[data[i].ArmorId]){
                        getItem = {itemType: "armor", deta: $dataArmors[data[i].ArmorId], text: data[i].GetText};
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(4), $dataArmors[data[i].ArmorId].name);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(5), $dataArmors[data[i].ArmorId].iconIndex);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(6), data[i].weight);
                        $gameVariables.setValue(NuunRandomItemsManager.randomItemsParams(3), index + 1);
                        break;
                    } else if (data[i].itemType === 3 && !!data[i].GainMoney){
                        const money = NuunRandomItemsManager.getEvalData(data[i].GainMoney);
                        getItem = {itemType: "money", deta: money, text: data[i].GetText, iconId: data[i].MoneyIconID};
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(4), money);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(5), data[i].MoneyIconID);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(6), data[i].weight);
                        $gameVariables.setValue(NuunRandomItemsManager.randomItemsParams(3), index + 1);
                        break;
                    } else if (data[i].itemType === 10 && $dataCommonEvents[data[i].Common]){
                        getItem = {itemType: "common", deta: data[i].Common, text: data[i].GetText};
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(4), data[i].Common);
                        NuunRandomItemsManager.setRandomItemData(NuunRandomItemsManager.randomItemsParams(6), data[i].weight);
                        $gameVariables.setValue(NuunRandomItemsManager.randomItemsParams(3), index + 1);
                        break;
                    }
                    break;//無効なIDなら終了
                }
                i++;
            }
        return getItem;
    };

    Game_Variables.prototype.setValueInRandomItem = function(variableId, value) {
        if (variableId > 0 && variableId < $dataSystem.variables.length) {
            if (typeof value === "number") {
                value = Math.floor(value);
            }
            this._data[variableId] = value;
        }
    };

})();
