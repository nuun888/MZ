# [地域マップBGM](https://raw.githubusercontent.com/nuun888/MZ/master/NUUN_RegionMapBGM.js)
# Ver.1.1.1
[ダウンロード](https://raw.githubusercontent.com/nuun888/MZ/master/NUUN_RegionMapBGM.js)
#### 必須、前提プラグイン

## 概要
リージョンによってマップBGMを変更します。  

## 設定
マップの設定のメモ欄  
`<RegionMapBgm[regionId]:[BGMFileName],[Volume],[Pitch],[Pan]>` 指定したリージョンID内の地域BGMを設定します。  
`[regionId]`:リージョンID  
`[BGMFileName]`:BGMファイル名(拡張子なし)  
`[Volume]`:音量  
`[Pitch]`:ピッチ  
`[Pan]`:位相(-100～100)  
`<RegionMapBgm6:Field2,90,100,0>` プレイヤーがリージョンID６番の場所に入ったときに、Field2のBGMが再生されます。  

## 更新履歴
2026/12/24 Ver.1.1.1  
NUUN_SymbolEncounterの追跡BGMに対応。  
マップ移動中は、地域BGMの取得および変更を行わないように修正。  
2026/12/19 Ver.1.1.0  
NUUN_Baseなしで実行できるように仕様を変更。  
乗り物に搭乗している間は、地域BGMが適用されないように修正。  
乗り物から降りた際に、降車地点の地域BGMではなく、乗車前のBGMが再生される問題を修正。  
2023/1/9 Ver.1.0.0  
初版  
