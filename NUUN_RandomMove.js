/*:-----------------------------------------------------------------------------------
 * NUUN_RandomMove.js
 * 
 * Copyright (C) 2026 NUUN
 * -------------------------------------------------------------------------------------
 */
/*:
 * @target MZ
 * @plugindesc Random Directional Movement
 * @author NUUN
 * @version 1.1.0
 * 
 * @help
 * Randomize directional key inputs during movement.
 * 
 * Main Features
 * Randomize directional key input based on traits.
 * Randomize directional key input based on a switch.
 * “Specify directional keys by region.
 * 
 * This plugin does not provide a function to disable mouse-based movement.
 * Directional key randomization does not apply to mouse input.
 * A separate plugin is required to disable mouse-based movement.
 * Such as the Touch Input Disable Plugin (by Triacontane).
 * 
 * The region-based random direction feature allows you to customize directional key assignments within specified regions.
 * If the key setting is left blank, key assignments will be randomized each time the player enters the region.
 * 
 * Note field for traits
 * <RandomKeyMove> If an actor with this trait is in the party, directional key input becomes randomized.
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
 * 1/1/2027 Ver.1.1.0
 * Changed the specifications so that the plugin can run without NUUN_Base.
 * Modified the region-based random direction feature to randomize key assignments each time the player enters the region if the key setting is left blank.
 * Optimized processing.
 * 5/2/2026 Ver.1.0.1
 * Modified the behavior so that no processing is performed on tiles with a region ID of 0.
 * 4/30/2026 Ver.1.0.0
 * First edition.
 * 
 * @param RandomKeySwitch
 * @text Random direction switch
 * @desc Specify the switch ID that enables random direction.
 * @type switch
 * @default 0
 * 
 * @param RegionRandomKey
 * @text Region Random Direction
 * @desc Configure the random direction settings for regions.
 * @default 
 * @type struct<RandomKeyRegionSetting>[]
 * 
 * @param RandomMovementDisabled
 * @text Disabled map id
 * @desc Specify the map IDs where random movement is disabled.
 * @default 
 * @type map[]
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc 方向キーランダム移動
 * @author NUUN
 * @version 1.1.0
 * 
 * @help
 * 移動による方向キーの入力をランダム化します。
 * 
 * 主な機能
 * 特徴による方向キーの入力をランダム化。
 * スイッチによる方向キーの入力をランダム化。
 * リージョンによる方向キーの指定。
 * 
 * 当プラグインではマウス操作での移動を無効にする機能はありません。
 * マウスでの操作では方向キーのランダム化されません。
 * マウス操作での移動を無効にする場合は別途プラグインが必要です。
 * タッチ操作無効化プラグイン(トリアコンタン様)など
 * 
 * リージョンランダム方向のキー設定で指定のリージョンの方向を指定できます。
 * キー設定が設定されていない場合(空白)、そのリージョンに進入するたびにキーの割り当てがランダムになります。
 * 
 * 特徴を有するメモ欄
 * <RandomKeyMove> この特徴があるアクターがパーティ内に存在する場合、方向キーがランダムになります。
 * 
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
 * 2027/1/1
 * NUUN_Baseなしで実行できるように仕様を変更。
 * リージョンランダム方向でキー設定が空白の場合、そのリージョンに進入するたびにキーの割り当てをランダムに生成するように修正。
 * 処理の最適化。
 * 2026/5/2 Ver.1.0.1
 * リージョンIDが0のタイルでは処理を行わないように修正。
 * 2026/4/30 Ver.1.0.0
 * 初版
 * 
 * @param RandomKeySwitch
 * @text ランダム方向スイッチ
 * @desc ランダム方向を有効にするスイッチIDを指定します。
 * @type switch
 * @default 0
 * 
 * @param RegionRandomKey
 * @text リージョンランダム方向
 * @desc リージョンでのランダム方向の設定を行います。
 * @default 
 * @type struct<RandomKeyRegionSetting>[]
 * 
 * @param RandomMovementDisabled
 * @text 無効マップID
 * @desc ランダム移動を無効にするマップIDを指定します。
 * @default 
 * @type map[]
 * 
 * 
 */
/*~struct~RandomKeyRegionSetting:
 * 
 * @param RegionId
 * @text Region id
 * @desc Specify the region ID.
 * @type number
 * @max 255
 * @default 0
 * 
 * @param RegionKeySetting
 * @text Key setting
 * @desc Assign the directional keys. If left blank, the key assignments will be randomized.
 * @default {"DownKey":"down","LeftKey":"left","RightKey":"right","UpKey":"up"}
 * @type struct<KeySetting>
 * 
 */
/*~struct~RandomKeyRegionSetting:ja
 * 
 * @param RegionId
 * @text リージョンID
 * @desc リージョンIDを指定します。
 * @type number
 * @max 255
 * @default 0
 * 
 * @param RegionKeySetting
 * @text キー設定
 * @desc キーの割り当てを行います。空白の場合は、キーの割り当てがランダムになります。
 * @default {"DownKey":"down","LeftKey":"left","RightKey":"right","UpKey":"up"}
 * @type struct<KeySetting>
 * 
 */
/*~struct~KeySetting:
 * 
 * @param DownKey
 * @text Down arrow key
 * @desc Assign the key used to move down.
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default down
 * 
 * @param LeftKey
 * @text Left arrow key
 * @desc Assign the key used to move left.
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default left
 * 
 * @param RightKey
 * @text Right arrow key
 * @desc Assign the key used to move right.
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default right
 * 
 * @param UpKey
 * @text Up arrow key
 * @desc Assign the key used to move upward.
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default up
 * 
 */
/*~struct~KeySetting:ja
 * 
 * @param DownKey
 * @text 下方向キー
 * @desc 下方向に移動するキーの割り当てを行います。
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default down
 * 
 * @param LeftKey
 * @text 左方向キー
 * @desc 左方向に移動するキーの割り当てを行います。
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default left
 * 
 * @param RightKey
 * @text 右方向キー
 * @desc 右方向に移動するキーの割り当てを行います。
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default right
 * 
 * @param UpKey
 * @text 上方向キー
 * @desc 上方向に移動するキーの割り当てを行います。
 * @type select
 * @option Left
 * @value left
 * @option Right
 * @value right
 * @option Down
 * @value down
 * @option Up
 * @value up
 * @default up
 * 
 */

var Imported = Imported || {};
Imported.NUUN_RandomMove = true;

(() => {
    class Nuun_PluginParams_RandomMove {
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

    window.Nuun_PluginParams_RandomMove = Nuun_PluginParams_RandomMove;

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

    const params = Nuun_PluginParams_RandomMove.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunRandomMoveManager() {
        throw new Error("This is a static class");
    }

    window.NuunRandomMoveManager = NuunRandomMoveManager;

    NuunRandomMoveManager.params = function(code) {
        switch (code) {
            case 0:
                return params.RandomKeySwitch;
            case 1:
                return params.RandomMovementDisabled;
            case 2:
                return params.RegionRandomKey;
        }
    };

    NuunRandomMoveManager.getRandomMovementDisabled = function() {
        return this.params(1) || []
    };

    NuunRandomMoveManager.isRandomKeySwitch = function() {
        return $gameSwitches.value(this.params(0));
    };

    NuunRandomMoveManager.getRegionRandomKey = function() {
        return this.params(2) || []
    };


    Game_Actor.prototype.isKeyRomdomMove = function() {
        return this.traitObjects().some(trait => !!trait && (!!trait.meta.RandomKeyMove || !!trait.meta.RomdomKeyMove));
    };

    Game_Party.prototype.isKeyRomdomMove = function() {
        return this.members().some(member => member.isKeyRomdomMove());
    };

    const _Input_clear = Input.clear;
    Input.clear = function() {
        _Input_clear.apply(this, arguments);
        this._randomInput = null;
        this._regionKeyInput = null;
        this._randomRegionId = 0;
    };

    const _Input_updateDirection = Input._updateDirection;
    Input._updateDirection = function() {
        this._setRandomKey();
        _Input_updateDirection.apply(this, arguments);
    };

    const _Input_signX = Input._signX;
    Input._signX = function() {
        if (!this.isRandomMoveInput()) {
            return _Input_signX.apply(this, arguments);
        }
        const left = this.isPressed(Input._getInputKey(1)) ? 1 : 0;
        const right = this.isPressed(Input._getInputKey(2)) ? 1 : 0;
        return right - left;
    };

    const _Input_signY = Input._signY;
    Input._signY = function() {
        if (!this.isRandomMoveInput()) {
            return _Input_signY.apply(this, arguments);
        }
        const up = this.isPressed(Input._getInputKey(3)) ? 1 : 0;
        const down = this.isPressed(Input._getInputKey(0)) ? 1 : 0;
        return down - up;
    };
    
    Input.isRandomMoveInput = function() {
        if (NuunRandomMoveManager.getRandomMovementDisabled().some(mapId => !!$gameMap && mapId === $gameMap.mapId())) {
            return false;
        } else if (!this._regionKeyInput && !this._randomInput) {
            return false;
        } else {
            return true;
        }
    };
    
    Input._getInputKey = function(index) {
        if (!!this._regionKeyInput) {
            return this._regionKeyInput[index];
        } else if (!!this._randomInput) {
            return this._randomInput[index];
        } else {
            switch (index) {
                case 0:
                    return "down";
                case 1:
                    return "left";
                case 2:
                    return "right";
                case 3:
                    return "up";
            };
        }
    };

    Input._setRandomKey = function() {
        if (!(SceneManager._scene instanceof Scene_Map)) {
            this._randomInput = null;
            this._regionKeyInput = null;
            return;
        }
        if (this._isRegionRandomKey()) {
            return;
        } else if (this._isRandomMoveKey()) {//特徴及びスイッチによるランダムキー
            if (!!this._regionKeyInput || !!this._randomInput) return;
            this._randomInput = [];
            const dirs = ["down", "left", "right", "up"];
            for (let i = 0; i < 4; i++) {
                this._randomInput[i] = dirs.splice(Math.floor(Math.random() * dirs.length), 1)[0];
            }
        } else {
            this._randomInput = null;
        }
    };

    Input.setRegionRandomKey = function(data) {
        if (!!data.RegionKeySetting) {
            this._regionKeyInput ??= [];
            this._regionKeyInput[0] = data.RegionKeySetting.DownKey;
            this._regionKeyInput[1] = data.RegionKeySetting.LeftKey;
            this._regionKeyInput[2] = data.RegionKeySetting.RightKey;
            this._regionKeyInput[3] = data.RegionKeySetting.UpKey;
        } else {
            if (this._regionKeyInput && this._randomRegionId === data.RegionId) return;
            this._regionKeyInput = [];
            const dirs = ["down", "left", "right", "up"];
            for (let i = 0; i < 4; i++) {
                this._regionKeyInput[i] = dirs.splice(Math.floor(Math.random() * dirs.length), 1)[0];
            }
        }
        this._randomRegionId = data.RegionId;
    };

    Input._isRandomMoveKey = function() {
        if (!$gameSwitches || !$gameParty) return false;
        return NuunRandomMoveManager.isRandomKeySwitch() || $gameParty.isKeyRomdomMove();
    };

    Input._isRegionRandomKey = function() {
        if (!$dataMap || !NuunRandomMoveManager.params(2)) {
            this._regionKeyInput = null;
            return false;
        }
        const region = $gamePlayer.regionId();
        if (region === 0) {
            this._regionKeyInput = null;
            return false;
        }
        const find = NuunRandomMoveManager.getRegionRandomKey().find(data => data.RegionId === region);
        if (!!find) {
            this.setRegionRandomKey(find);//ランダムキーが設定されていても強制的に適用。
            return true;
        }
        this._regionKeyInput = null;
        return false;
    };

    
})();