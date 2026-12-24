/*:-----------------------------------------------------------------------------------
 * NUUN_RegionMapBGM.js
 * 
 * Copyright (C) 2023 NUUN
 * -------------------------------------------------------------------------------------
 */
/*:
 * @target MZ
 * @plugindesc Region Map BGM
 * @author NUUN
 * @version 1.1.1
 * 
 * @help
 * Change map BGM by region.
 * 
 * Map nots
 * <RegionMapBgm[regionId]:[BGMFileName],[Volume],[Pitch],[Pan]> Sets the regional BGM within the specified region ID.
 * [regionId]:region id
 * [BGMFileName]:BGM file name (no extension)
 * [Volume]:volume
 * [Pitch]:pitch
 * [Pan]:pan(-100～100)
 * <RegionMapBgm6:Field2,90,100,0> Field2's BGM will be played when the player enters the location with region ID 6.
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, or authorized retailers.
 * 
 * Log
 * 12/24/2026 Ver.1.1.1
 * Added support for the chase BGM feature in NUUN_SymbolEncounter.
 * Modified the behavior to prevent regional BGM from being retrieved or changed during map transfers.
 * 12/19/2026 Ver.1.1.0
 * Changed the specifications so that the plugin can run without NUUN_Base.
 * Fixed an issue where regional BGM was applied while riding a vehicle.
 * Fixed an issue where the BGM from before boarding a vehicle was played instead of the regional BGM at the disembarkation location.
 * 1/9/2023 Ver.1.0.0
 * First edition.
 * 
 * 
 * @command EnabledRegionMapBgm
 * @desc Specify whether to prohibit changing the area map BGM.
 * @text Prohibition of area map BGM change enabled
 * 
 * @arg SetRegionMapBgmEnabled
 * @text Change
 * @desc Prohibited with ON. OFF allows it.
 * @type boolean
 * @default true
 * 
 * @param RegionMapBgm
 * @text Regional BGM settings
 * @desc Set the regional BGM.
 * @type struct<RegionMapBgmsList>[]
 * @default []
 * 
 */
/*~struct~RegionMapBgmsList:
 * 
 * @param MapId
 * @text Map ID
 * @desc Map id.
 * @type map
 * @default 0
 * 
 * @param RegionMapBgm
 * @text Map area BGM settings
 * @desc Set the area BGM in the map.
 * @type struct<RegionMapBgmList>[]
 * @default []
 * 
 */
/*~struct~RegionMapBgmList:
 * 
 * @param RegionId
 * @text Region id
 * @desc Region id.
 * @type number
 * @default 0
 * 
 * @param name
 * @text BGM file
 * @desc Specify BGM.
 * @type file
 * @dir audio/bgm
 * 
 * @param volume
 * @text BGM volume
 * @desc Set the BGM volume.
 * @type number
 * @default 90
 * @min 0
 * 
 * @param pitch
 * @text BGM Pitch
 * @desc Set the pitch of BGM.
 * @type number
 * @default 100
 * 
 * @param pan
 * @text BGM pan
 * @desc Set the pan of BGM.
 * @type number
 * @max 100
 * @min -100
 * @default 0
 * 
 * 
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc 地域マップBGM
 * @author NUUN
 * @version 1.1.1
 * 
 * @help
 * リージョンによってマップBGMを変更します。
 * 
 * マップの設定のメモ欄
 * <RegionMapBgm[regionId]:[BGMFileName],[Volume],[Pitch],[Pan]> 指定したリージョンID内の地域BGMを設定します。
 * [regionId]:リージョンID
 * [BGMFileName]:BGMファイル名(拡張子なし)
 * [Volume]:音量
 * [Pitch]:ピッチ
 * [Pan]:位相(-100～100)
 * <RegionMapBgm6:Field2,90,100,0> プレイヤーがリージョンID6番の場所に入ったときに、Field2のBGMが再生されます。
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 更新履歴
 * 2026/12/24 Ver.1.1.1
 * NUUN_SymbolEncounterの追跡BGMに対応。
 * マップ移動中は、地域BGMの取得および変更を行わないように修正。
 * 2026/12/19 Ver.1.1.0
 * NUUN_Baseなしで実行できるように仕様を変更。
 * 乗り物に搭乗している間は、地域BGMが適用されないように修正。
 * 乗り物から降りた際に、降車地点の地域BGMではなく、乗車前のBGMが再生される問題を修正。
 * 2023/1/9 Ver.1.0.0
 * 初版
 * 
 * 
 * @command EnabledRegionMapBgm
 * @desc 地域マップBGMを変更を禁止にするか指定します。
 * @text 地域マップBGM変更禁止有効
 * 
 * @arg SetRegionMapBgmEnabled
 * @text 変更
 * @desc ONで禁止。OFFで許可します。
 * @type boolean
 * @default true
 * 
 * 
 * @param RegionMapBgm
 * @text 地域BGM設定
 * @desc 地域BGMの設定を行います。
 * @type struct<RegionMapBgmsList>[]
 * @default []
 * 
 */
/*~struct~RegionMapBgmsList:ja
 * 
 * @param MapId
 * @text マップID
 * @desc マップID
 * @type map
 * @default 0
 * 
 * @param RegionMapBgm
 * @text マップ内地域BGM設定
 * @desc マップ内の地域BGMの設定を行います。
 * @type struct<RegionMapBgmList>[]
 * @default []
 * 
 */
/*~struct~RegionMapBgmList:ja
 * 
 * @param RegionId
 * @text リージョンID
 * @desc リージョンID
 * @type number
 * @default 0
 * 
 * @param name
 * @text BGMファイル
 * @desc BGMを指定します。
 * @type file
 * @dir audio/bgm
 * 
 * @param volume
 * @text BGMの音量
 * @desc BGMを音量を設定します。
 * @type number
 * @default 90
 * @min 0
 * 
 * @param pitch
 * @text BGMのピッチ
 * @desc BGMをピッチを設定します。
 * @type number
 * @default 100
 * 
 * @param pan
 * @text BGMの位相
 * @desc BGMを位相を設定します。
 * @type number
 * @default 0
 * @max 100
 * @min -100
 * 
 * 
 * 
 */

var Imported = Imported || {};
Imported.NUUN_RegionMapBGM = true;

(() => {
    class Nuun_PluginParams_RegionMapBGM {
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

    window.Nuun_PluginParams_RegionMapBGM = Nuun_PluginParams_RegionMapBGM;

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

    const params = Nuun_PluginParams_RegionMapBGM.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunRegionMapBGMManager() {
        throw new Error("This is a static class");
    }

    window.NuunRegionMapBGMManager = NuunRegionMapBGMManager;

    NuunRegionMapBGMManager.regionBgmData = null;

    NuunRegionMapBGMManager.params = function(code) {
        switch (code) {
            case 0:
                return params.RegionMapBgm || [];
        }
    };

    NuunRegionMapBGMManager.getMetaCodeList = function(object, method) {
        const meta = object.meta[method];
        if (!meta || meta === true) return null;
        if (meta.indexOf('[') >= 0) {
            const log = ($gameSystem.isJapanese() ? "パラメータに[]が含まれています。[]を外して記入して下さい。" : "The parameter contains []. Please remove the [] and enter it.");
            throw ["ParameterError", log];
        }
        return meta.split(',');
    };


    PluginManager.registerCommand(pluginName, 'EnabledRegionMapBgm', args => {
        $gameMap.setEnabledRegionMapBgm(eval(args.SetRegionMapBgmEnabled));
    });


    const _Game_Map_autoplay = Game_Map.prototype.autoplay;
    Game_Map.prototype.autoplay = function() {
        _Game_Map_autoplay.apply(this, arguments);
        NuunRegionMapBGMManager.regionBgmData = null;
        this.setRegionBgm();
    };

    Game_Map.prototype.isRegionBgm = function() {
        return !this._enabledRegionMapBgm && !$gamePlayer.isInVehicle() && !this._symbolEncSavedBgm;
    };

    Game_Map.prototype.setEnabledRegionMapBgm = function(flag) {
        this._enabledRegionMapBgm = flag;
        if (!flag) {
            NuunRegionMapBGMManager.regionBgmData = null;
            this.setRegionBgm();
        }
    };

    Game_Map.prototype.setRegionBgm = function() {
        if ($gamePlayer.isTransferring() || !this.isRegionBgm()) return;
        const regionId = $gamePlayer.regionId();
        const regionData = this.mapId() +"region"+ regionId;
        if (regionData !== NuunRegionMapBGMManager.regionBgmData) {
            const regionBgm = this.getRegionBgm(regionId);
            if (regionBgm) {
                AudioManager.playBgm(regionBgm);
            } else if ($dataMap.autoplayBgm) {
                AudioManager.playBgm($dataMap.bgm);
            }
            NuunRegionMapBGMManager.regionBgmData = regionData;
        }
    };

    const _Game_Map_update = Game_Map.prototype.update;
    Game_Map.prototype.update = function(sceneActive) {
        _Game_Map_update.apply(this, arguments);
        this.updateRegionBgm();
    };

    Game_Map.prototype.updateRegionBgm = function() {
        if (this.isRegionBgm()) {
            this.setRegionBgm();
        }
    };

    Game_Map.prototype.getRegionBgm = function(regionId) {
        const mapData = $dataMap;
        if (mapData.meta["RegionMapBgm" + regionId]) {
            const array = NuunRegionMapBGMManager.getMetaCodeList(mapData, "RegionMapBgm" + regionId);
            if (array) {
                return {name: array[0], volume: Number(array[1]), pitch: Number(array[2]), pan: Number(array[3])};
            }
        }
        const list = NuunRegionMapBGMManager.params(0).find(bgm => bgm.MapId === this._mapId);
        if (list) {
            const bgmData = list.RegionMapBgm.find(data => data.RegionId === regionId);
            if (bgmData) {
                return {name: bgmData.name, volume: bgmData.volume, pitch: bgmData.pitch, pan: bgmData.pan};
            }
        }
        return null;
    };

    Game_Map.prototype.getCurrentRegionBgm = function() {
        if ($gamePlayer.isTransferring() || this._enabledRegionMapBgm || $gamePlayer.isInVehicle()) return null;
        const regionId = $gamePlayer.regionId();
        return this.getRegionBgm(regionId) || ($dataMap.autoplayBgm ? $dataMap.bgm : null);
    };

    Game_Map.prototype.replayWalkingRegionBgm = function() {
        if (this._enabledRegionMapBgm) return;
        const x = $gamePlayer._x;
        const y = $gamePlayer._y;
        const regionId = this.regionId(x, y);
        const regionBgm = this.getRegionBgm(regionId);
        const regionData = this.mapId() +"region"+ regionId;
        if (regionData !== NuunRegionMapBGMManager.regionBgmData && regionBgm) {
            $gameSystem.walkingRegionBgm(regionBgm);
        } else if (!regionBgm) {
            $gameSystem.saveWalkingBgm2();
        }
        NuunRegionMapBGMManager.regionBgmData = regionData;
    };

    const _Game_System_replayWalkingBgm = Game_System.prototype.replayWalkingBgm;
    Game_System.prototype.replayWalkingBgm = function() {
        $gameMap.replayWalkingRegionBgm();
        _Game_System_replayWalkingBgm.apply(this, arguments)
    };

    Game_System.prototype.walkingRegionBgm = function(bgm) {
        this._walkingBgm = bgm;
    };
    
    
})();