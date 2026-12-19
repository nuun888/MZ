/*:-----------------------------------------------------------------------------------
 * NUUN_StealableItems.js
 * 
 * Copyright (C) 2020 NUUN
 * -------------------------------------------------------------------------------------
 */ 
/*:
 * @target MZ
 * @plugindesc Steal Skills and Items
 * @author NUUN
 * @version 1.6.0
 * 
 * @help
 * Allows you to create skills that steal items and gold from enemies, as well as skills that allow enemies to steal items and gold from the party.
 * 
 * To create a skill that steals items, enter the following notetag in the Note field of a skill or item.
 * This tag can be used by both actors and enemies.
 * <stealSkill:[rate]>
 * [rate]: Success rate (%)
 * Example: <stealSkill:80>
 * Enables the steal effect.
 * 
 * To create a skill that steals gold from enemies, enter the following notetag in the Note field of a skill or item.
 * This tag is for actors only.
 * <goldStealSkill:[rate], [gold], [variance]>
 * [rate]: Success rate (%)
 * [gold]: Amount of gold that can be stolen at a time
 * [variance]: Variance (±%)
 * Example: <goldStealSkill:50>
 * 
 * To create a skill that allows enemies to steal gold from the party, enter the following notetags in the Note field of a skill or item.
 * These tags are for enemies only.
 * <goldStealSkill:[rate],[gold]>
 * [rate]: Success rate (%)
 * [gold]: Amount of gold to steal
 * <goldStealSkillRate:[rate],[goldRate]>
 * [rate]: Success rate (%)
 * [goldRate]: Percentage of the party's gold to steal
 * 
 * Example
 * <goldStealSkill:100, 400>
 * There is a 100% chance that 400 gold will be stolen from the party.
 * <goldStealSkillRate:70, 30>
 * There is a 70% chance that 30% of the party's gold will be stolen.
 * 
 * 
 * To specify items that can be stolen from enemies, enter the following notetag in the Note field of an enemy.
 * <steal [itemType]:[id], [rate], [condTag], [condMode]>
 * [itemType]: Item type (I: Item, W: Weapon, A: Armor, M: Gold)
 * [id]: Item, weapon, or armor ID, or the amount of gold
 * [rate]: Success rate (%)
 * The following settings require the Conditions Base plugin.
 * They can be omitted if no conditions are specified.
 * [condTag]: Condition tag (Optional, requires Conditions Base)
 * [condMode]: Condition mode (Optional, requires Conditions Base)
 * 0: Any condition must be met
 * 1: All conditions must be met
 * 
 * <steal I:Item ID, Rate>
 * Specifies an item that can be stolen.
 * <steal W:Weapon ID, Rate>
 * Specifies a weapon that can be stolen.
 * <steal A:Armor ID, Rate>
 * Specifies a piece of armor that can be stolen.
 * <steal M:Gold Amount, Rate>
 * Specifies the amount of gold that can be stolen.
 * 
 * Conditionally Stealable Items
 * <Steal[condTag]:[id],[id],[id]...>
 * The item can be stolen when the user of the steal skill meets the conditions of the specified IDs.
 * <TargetSteal[condTag]:[id],[id],[id]...>
 * The item can be stolen when the target meets all the conditions of the specified IDs.
 * <PartySteal[condTag]:[id],[id],[id]...>
 * The item can be stolen when the party members meet all the conditions of the specified IDs.
 * <TroopSteal[condTag]:[id],[id],[id]...>
 * The item can be stolen when the enemy troop meets all the conditions of the specified IDs.
 * [condTag]: Condition tag (Optional, requires Conditions Base)
 * [id]: Condition list ID
 * Example: <StealCond1:1,14,15>
 * 
 * Enemy Note field
 * <Steal_[itemType]_[itemId]:[count], [variance]>
 * [itemType]:
 * I: Item
 * W: Weapon
 * A: Armor
 * [itemId]: Item ID
 * [count]: Maximum number of times the item can be stolen
 * [variance]: Variance (±%)
 * 
 * To specify which items enemies can steal from the party, use the "Items Stolen by Enemies" plugin parameter.
 * 
 * Note fields of actors, classes, weapons, armors, states, and enemies.
 * <steal_sr: [±rate]> Additive modifier
 * <steal_sr_Percent: [rate%]> Multiplicative modifier
 * Modifies the steal success rate through trait-bearing objects.
 * <stealResist: [rate%]>
 * Sets the steal resistance rate through trait-bearing objects.
 * <stealResist: 50> Reduces the chance of being stolen from by 50%.
 * 
 * The following variables and functions are available to retrieve steal-related statistics.
 * Total number of times items have been stolen from enemies.
 * $gameSystem._stealCount
 * $gameSystem.getBattleSteal()
 * Total amount of gold stolen from enemies.
 * $gameSystem._stealGoldSum
 * $gameSystem.getBattleStealGold()
 * Total number of times items have been stolen by enemies.
 * $gameSystem._stolenCount
 * $gameSystem.getBattleStolen()
 * Total amount of gold stolen by enemies.
 * $gameSystem._stolenGoldSum
 * $gameSystem.getBattleStolenGold()
 * 
 * Steal Success Rate Calculation
 * Skill or item success rate * (Multiplicative modifier + Additive modifier)
 * If the success rate adjusted by these modifiers is displayed on the status screen, the displayed rate may differ from the actual success
 * rate depending on the success rate of the skill or item.
 * 
 * 
 * Terms of Use
 * Credit: Optional
 * Commercial use: Possible
 * Modifications: Possible
 * Redistribution: Possible
 * Support is not available for modified versions or downloads from sources other than https://github.com/nuun888/MZ, or authorized retailers.
 * 
 * 
 * Log
 * 12/19/2026 Ver 1.6.0
 * Changed the specification to allow the plugin to run without NUUN_Base.
 * Added the ability to store the total number of times items have been stolen from and by enemies in variables.
 * Added the ability to retrieve and store the total amounts of gold stolen from and by enemies in variables.
 * Fixed an issue where setting the item steal limit to 0 (unlimited) was not applied correctly.
 * Fixed an issue where setting a steal skill's success rate to 0% was treated as 100%.
 * Fixed an issue where the gold steal success rate specified for enemies was not applied.
 * Fixed an issue where the amount of gold stolen by enemies was not calculated correctly when stealing a percentage of the party's gold.
 * Fixed an issue where the total amount of stolen gold was not recorded correctly.
 * Fixed an error that occurred when retrieving the steal success rate.
 * 4/25/2025 Ver 1.5.3
 * Fixed an error when displaying stealable items in the Monster Book.
 * 2/2/2025 Ver 1.5.2
 * Revised popup processing.
 * 9/7/2024 Ver 1.5.1
 * Added the ability to specify the number of times an item can be stolen.
 * Added support for displaying a message when the party has no gold.
 * Fixed an issue where the displayed amount of stolen gold could exceed
 * the party's current gold.
 * 9/1/2024 Ver 1.5.0
 * Added effects that boost the steal success rate of enemies.
 * Added support for applying Luck to the steal success rate.
 * 5/11/2024 Ver 1.4.2
 * Prevented stealing between allies.
 * Fixed audio panning.
 * 7/2/2022 Ver 1.4.1
 * Added processing to display stolen items on the battle results screen.
 * 6/14/2022 Ver 1.4.0
 * Added popup support (requires NUUN_popUp).
 * Removed unused plugin parameters.
 * 1/25/2022 Ver 1.3.2
 * Revised success rate and resistance rate calculations.
 * 11/13/2021 Ver 1.3.1
 * Added support for conditional stealing.
 * 10/24/2021 Ver 1.3.0
 * Changed the message format.
 * Added the ability to steal the same item an unlimited number of times.
 * Added the ability to randomly select an item from all stealable items.
 * 6/18/2021 Ver 1.2.0
 * Fixed an issue where steal rate boosts were not calculated correctly.
 * Added the ability to display a message when there are no items or gold
 * to steal.
 * Added the ability to play an SE when stealing succeeds.
 * 2/20/2021 Ver 1.1.1
 * Fixed an issue where multiplicative steal success rate modifiers
 * were not retrieved correctly.
 * 2/5/2021 Ver 1.1.0
 * Implemented steal resistance.
 * 1/24/2021 Ver 1.0.1
 * Fixed an issue where steal-related statistics, such as the number of
 * times items had been stolen, could not be retrieved correctly.
 * 11/21/2020 Ver 1.0.0
 * First edition.
 * 
 * @param StealMode
 * @text Prevent Repeated Gold Stealing
 * @desc Prevents the same gold from being stolen more than once.
 * @type boolean
 * @default true
 * 
 * @param StealCount
 * @text Item Steal Limit
 * @desc Maximum number of times each item can be stolen. 0: Unlimited.
 * @type number
 * @default 1
 * 
 * @param StealProcess
 * @text Steal Process
 * @desc Specifies how stealable items and gold are selected.
 * @type select
 * @option First Matching Item
 * @value 0
 * @option Random Selection from All Stealable Items and Gold
 * @value 1
 * @default 0
 * 
 * @param NotStealName
 * @text Steal Failure Message
 * @desc Message displayed when stealing items or gold fails. %1: User %2: Target
 * @default Failed to steal anything from %2!
 * 
 * @param NonStealName
 * @text No Stealable Items Message
 * @desc Message displayed when there are no items to steal. %1: User %2: Target
 * @default %2 has nothing to steal!
 * 
 * @param NonStealGoldName
 * @text No Stealable Gold Message
 * @desc Message displayed when there is no gold to steal. %1: User %2: Target
 * @default %2 has no gold!
 * 
 * @param GetStealName
 * @text Steal Success Message
 * @desc Message displayed when stealing items or gold from enemies succeeds. %1: User %2: Target %3: Stolen item or gold amount
 * @default Stole %3 from %2!
 * 
 * @param StolenName
 * @text Stolen Items or Gold Message
 * @desc Message displayed when enemies steal items or gold. %1: User %2: Target %3: Stolen item or gold amount
 * @default %1 stole %3 from %2!
 * 
 * @param StolenItemDrop
 * @text Recover Stolen Items
 * @desc Determines whether enemies drop stolen items when defeated.
 * @type boolean
 * @default false
 * 
 * @param StolenGoldDrop
 * @text Recover Stolen Gold
 * @desc Determines whether enemies drop stolen gold when defeated.
 * @type boolean
 * @default false
 * 
 * @param stolenItems
 * @text Items Stolen by Enemies
 * @desc Configures the items that enemies can steal from the party.
 * @default []
 * @type struct<stolenItems>[]
 * 
 * @param StealCountVariable
 * @text Steal Count Variable
 * @desc Specifies the variable that stores the total number of times items have been stolen from enemies.
 * @type variable
 * @default 0
 * 
 * @param StolenCountVariable
 * @text Stolen Count Variable
 * @desc Specifies the variable that stores the total number of times items have been stolen by enemies.
 * @type variable
 * @default 0
 * 
 * @param StealGoldSumVariable
 * @text Total Gold Stolen from Enemies Variable
 * @desc Specifies the variable that stores the total amount of gold stolen from enemies.
 * @type variable
 * @default 0
 * 
 * @param StolenGoldSumVariable
 * @text Total Gold Stolen by Enemies Variable
 * @desc Specifies the variable that stores the total amount of gold stolen by enemies.
 * @type variable
 * @default 0
 * 
 * 
 * @param SuccessSE
 * @text Item Steal SE Settings
 * @default ------------------------------
 * 
 * @param StealSuccessSE
 * @text Steal Success SE
 * @desc SE played when stealing an item succeeds.
 * @type file
 * @dir audio/se/
 * @parent SuccessSE
 * 
 * @param volume
 * @text Volume
 * @desc Volume.
 * @type number
 * @default 90
 * @parent SuccessSE
 * 
 * @param pitch
 * @text Pitch
 * @desc Pitch.
 * @type number
 * @default 100
 * @parent SuccessSE
 * 
 * @param pan
 * @text Pan
 * @desc Pan.
 * @type number
 * @default 0
 * @max 100
 * @min -100
 * @parent SuccessSE
 * 
 * @param GoldSuccessSE
 * @text Gold Steal SE Settings
 * @default ------------------------------
 * 
 * @param StealGoldSuccessSE
 * @text Gold Steal Success SE
 * @desc SE played when stealing gold succeeds.
 * @type file
 * @dir audio/se/
 * @parent GoldSuccessSE
 * 
 * @param G_volume
 * @text Volume
 * @desc Volume.
 * @type number
 * @default 90
 * @parent GoldSuccessSE
 * 
 * @param G_pitch
 * @text Pitch
 * @desc Pitch.
 * @type number
 * @default 100
 * @parent GoldSuccessSE
 * 
 * @param G_pan
 * @text Pan
 * @desc Pan.
 * @type number
 * @default 0
 * @max 100
 * @min -100
 * @parent GoldSuccessSE
 * 
 * 
 */ 
/*~struct~stolenItems:
 * 
 * @param stolenItemId
 * @text Stealable Item ID
 * @desc Specifies the item that can be stolen by enemies.
 * @type item
 * 
 * @param weight
 * @text Weight
 * @desc Specifies the selection weight. Higher values make the item more likely to be stolen.
 * @type number
 * @default 5
 * 
 * @param stolenSwitch
 * @text Switch
 * @desc Specifies the switch that must be ON for the item to be stolen. 0: No condition.
 * @type switch
 * @default 0
 * 
 */
/*:ja
 * @target MZ
 * @plugindesc 盗みスキル、アイテム
 * @author NUUN
 * @version 1.6.0
 * 
 * @help
 * 敵からアイテムやお金を盗むスキルまたは、敵からアイテム、お金を盗まれるスキルを
 * 作ることが出来ます。
 * 
 * アイテムを盗むスキルを作るには、スキル、アイテムのメモ欄に以下を記述します。
 * このタグはアクター、敵両方で使用できます。
 * <stealSkill:[rate]>
 * [rate]:成功率
 * 例<stealSkill:80>
 * 盗みスキルを設定します。
 * 
 * 敵からお金を盗むスキルを作るには、スキル、アイテムのメモ欄に以下を記述します。
 * このタグはアクター専用です。
 * <goldStealSkill:[rate], [gold], [variance]>
 * [rate]:成功率 [gold]:１回で盗める金額 [variance]:分散度±
 * <goldStealSkill:50>
 * 
 * 敵からお金を盗まれるスキルを作るには、スキル、アイテムのメモ欄に以下を記述します。
 * 以下のタグは敵専用です。
 * <goldStealSkill:[rate],[gold]>
 * [rate]:成功率 [gold]:盗める金額
 * <goldStealSkillRate:[rate],[goldRate]>
 * [rate]:成功率 [goldRate]:盗める金額割合
 * 
 * 例
 * <goldStealSkill:100, 400>
 * 100%の確率で400Ｇ奪われます。
 * <goldStealSkillRate:70, 30>
 * 70%の確率で所持金の30%が奪われます。
 * 
 * 
 * 敵から盗めるアイテムを設定するには、敵のメモ欄に以下を記述します。
 * <steal [itemType]:[id], [rate], [condTag], [condMode]>
 * [itemType]：アイテムタイプ　I アイテム　W 武器　A 防具　M 金額
 * [id]:アイテム、武器、防具のID、または盗める金額
 * [rate]：成功率(100分率)
 * 以下の設定は条件付きベースプラグインが必要です。条件を指定しない場合は省略できます。
 * [condTag]：条件タグ ※省略可能　条件付きベースが必要です。
 * [condMode]：条件モード ※省略可能　条件付きベースが必要です。0:一部一致 1:全て一致
 * 
 * <steal I:アイテムID, 確率>
 * 盗めるアイテムを設定します。
 * <steal W:武器ID, 確率>
 * 盗める武器を設定します。
 * <steal A:防具ID, 確率>
 * 盗める防具を設定します。
 * <steal M:金額, 確率>
 * 盗める金額を設定します。
 * 
 * 条件付き盗めるアイテム
 * <Steal[condTag]:[id],[id],[id]...> 盗みスキル発動者が指定したIDの条件を満たしたときに盗めます。
 * <TargetSteal[condTag]:[id],[id],[id]...> 盗み対象が指定したIDの条件を全て満たしたときに盗めます。
 * <PartySteal[condTag]:[id],[id],[id]...> パーティメンバーの指定したIDの条件を全て満たしたときに盗めます。
 * <TroopSteal[condTag]:[id],[id],[id]...> 敵グループの指定したIDの条件を全て満たしたときに盗めます。
 * [condTag]：条件タグ ※省略可能　条件付きベースが必要です。
 * [id]：条件リストのID
 * <StealCond1:1,14,15> 
 * 
 * 敵のメモ欄
 * <Steal_[itemType]_[itemId]:[盗める回数], [分散度]>
 * [itemType]:
 * I:アイテム
 * W:武器
 * A:防具
 * [itemId]:アイテムID
 * [盗める回数]:盗める最大回数
 * [分散度]:分散度±
 * 
 * 敵から盗まれるアイテムを設定するには、プラグインパラメータの「敵から奪われるアイテム設定」から設定します。
 * 
 * アクター、職業、武器、防具、ステート、エネミーのメモ欄
 * <steal_sr: [±追加確率]> 加算増減
 * <steal_sr_Percent: [%追加確率]> 割合増減
 * 特徴を有するメモ欄に盗みの成功確率を変更します。
 * <stealResist: [%確率]>
 * 特徴を有するメモ欄に盗みの抵抗率を設定します。
 * <stealResist: 50> 盗まれる確率が50%低下します。
 * 
 * 盗んだ回数等を参照できるように以下の変数及び関数を用意しています。
 * アイテムを盗んだ回数。
 * $gameSystem._stealCount
 * $gameSystem.getBattleSteal()
 * お金を盗んだ合計金額。
 * $gameSystem._stealGoldSum
 * $gameSystem.getBattleStealGold()
 * アイテムを盗まれた回数。
 * $gameSystem._stolenCount
 * $gameSystem.getBattleStolen()
 * お金を盗まれた合計金額。
 * $gameSystem._stolenGoldSum
 * $gameSystem.getBattleStolenGold()
 * 
 * 盗み時の確率計算
 * スキル、アイテムの成功確率 * (成功率補正% + 成功率補正+)
 * 成功率補正%と成功率補正+を補正した確率でステータス画面に表示させる場合、スキル、アイテムの成功確率によっては
 * 計算上と表示上の確率とは異なる確率になります。
 * 
 * 利用規約
 * クレジット表記：任意
 * 商業利用：可能
 * 改変：可能
 * 再配布：可能
 * https://github.com/nuun888/MZ、正規販売サイト以外からのダウンロード、改変済みの場合はサポートは対象外となります。
 * 
 * 
 * 更新履歴
 * 2026/12/19 Ver 1.6.0
 * NUUN_Baseなしで実行できるように仕様を変更。
 * アイテムを盗んだ累計回数、盗まれた累計回数を変数に格納する機能を追加。
 * 盗んだ累計金額、盗まれた累計金額を取得及び変数に格納する機能を追加。
 * 盗めるアイテム回数を0（無制限）に設定しても正常に適用されない問題を修正。
 * 盗みスキルの成功率を0%に設定すると100%として扱われてしまう問題を修正。
 * 敵に設定したお金の盗み確率が適用されない問題を修正。
 * 敵が所持金の割合でお金を盗む際に、金額が正常に計算されない問題を修正。
 * 盗んだ累計金額が正常に記録されない問題を修正。
 * 盗み成功率の取得時にエラーが発生する問題を修正。
 * 2025/4/25 Ver 1.5.3
 * モンスター図鑑で盗みアイテム表示時のエラーを修正。
 * 2025/2/2 Ver 1.5.2
 * ポップアップの処理の修正。
 * 2024/9/7 Ver 1.5.1
 * 盗める回数を指定できる機能を追加。
 * メンバーの所持金がない場合のメッセージを表示できるように修正。
 * 盗んだ金額がメンバーの所持金以上の金額で表示されてしまう問題を修正。
 * 2024/9/1 Ver 1.5.0
 * 敵の盗み率にブーストさせる効果を追加。
 * 盗み確率に運を適用できるように修正。
 * 2024/5/11 Ver 1.4.2
 * 味方同士に対して盗みを実行しないように修正。
 * 位相を修正。
 * 2022/7/2 Ver 1.4.1
 * リザルトに盗んだアイテムを表示するための処理を追加。
 * 2022/6/14 Ver 1.4.0
 * ポップアップに対応。(要NUUN_popUp)
 * 使用していなかったプラグインパラメータを削除。
 * 2022/1/25 Ver 1.3.2
 * 確率、抵抗率の処理を修正。
 * 2021/11/13 Ver 1.3.1
 * 条件付きに対応。
 * 2021/10/24 Ver 1.3.0
 * メッセージのフォーマットを変更。
 * 同じアイテムを何度でも盗める機能を追加。
 * 全盗めるアイテムから抽選して盗む機能を追加。
 * 2021/6/18 Ver 1.2.0
 * ブーストの計算が正常に行えていなかった問題を修正。
 * アイテム、お金を持っていない場合のメッセージを表示する機能を追加。
 * 盗み成功時にSEを鳴らす機能を追加。
 * 2021/2/20 Ver 1.1.1
 * 盗み成功率の割合増減が正常に取得できていなかった問題を修正。
 * 2021/2/5 Ver 1.1.0
 * 盗みの抵抗実装。
 * 2021/1/24 Ver 1.0.1
 * アイテムを盗んだ回数などのパラメータが正常に取得できない問題を修正。
 * 2020/11/21 Ver 1.0.0
 * 初版
 * 
 * @param StealMode
 * @text お金の再取得禁止
 * @desc 一度盗んだお金を再度盗めないようにします。
 * @type boolean
 * @default true
 * 
 * @param StealCount
 * @text 盗めるアイテム回数
 * @desc 1アイテムの盗める回数。0で無制限
 * @type number
 * @default 1
 * 
 * @param StealProcess
 * @text 盗むときの処理
 * @desc 盗み処理を指定します。
 * @type select
 * @option 最初に一致したアイテム
 * @value 0
 * @option 全ての盗めるアイテム、お金から抽選
 * @value 1
 * @default 0
 * 
 * @param NotStealName
 * @text 盗めなかった時のメッセージ
 * @desc アイテムやお金を盗めなかった時のメッセージ。%1:使用者 %2:対象
 * @default %2から何も盗めなかった！
 * 
 * @param NonStealName
 * @text 盗めるアイテムがない時のメッセージ
 * @desc 盗めるアイテムがない時のメッセージ。%1:使用者 %2:対象
 * @default %2は何も持っていない！
 * 
 * @param NonStealGoldName
 * @text 盗めるお金がない時のメッセージ
 * @desc 盗めるお金がない時のメッセージ。%1:使用者 %2:対象
 * @default %2はお金を持っていない！
 * 
 * @param GetStealName
 * @text 盗みに成功した時のメッセージ
 * @desc 敵からアイテムやお金を盗んだ時のメッセージ。%1:使用者 %2:対象 %3:盗んだアイテムまたは金額
 * @default %2から%3を盗んだ！
 * 
 * @param StolenName
 * @text 盗まれた時のメッセージ
 * @desc 敵にアイテムやお金を盗まれた時のメッセージ。%1:使用者 %2:対象 %3:盗まれたアイテムまたは金額
 * @default %2から%3を盗み取った！
 * 
 * @param StolenItemDrop
 * @text 盗まれたアイテムの回収
 * @desc 敵から盗まれたアイテムを撃破後、ドロップするか。
 * @type boolean
 * @default false
 * 
 * @param StolenGoldDrop
 * @text 盗まれたお金の回収
 * @desc 敵から盗まれたお金を撃破後、ドロップするか。
 * @type boolean
 * @default false
 * 
 * @param stolenItems
 * @text 敵から奪われるアイテム設定
 * @desc 敵から奪われるアイテムの設定です。
 * @default []
 * @type struct<stolenItems>[]
 * 
 * @param StealCountVariable
 * @text 盗んだ回数変数
 * @desc アイテムを盗んだ累計回数を格納する変数を指定します。
 * @type variable
 * @default 0
 * 
 * @param StolenCountVariable
 * @text 盗まれた回数変数
 * @desc アイテムを盗まれた累計回数を格納する変数を指定します。
 * @type variable
 * @default 0
 * 
 * @param StealGoldSumVariable
 * @text 盗んだ合計金額変数
 * @desc 敵から盗んだお金の累計金額を格納する変数を指定します。
 * @type variable
 * @default 0
 * 
 * @param StolenGoldSumVariable
 * @text 盗まれた合計金額変数
 * @desc 敵から盗まれたお金の累計金額を格納する変数を指定します。
 * @type variable
 * @default 0
 * 
 * 
 * @param SuccessSE
 * @text アイテム盗みSE設定
 * @default ------------------------------
 * 
 * @param StealSuccessSE
 * @text 盗み成功時SE
 * @desc 盗み成功時のSE
 * @type file
 * @dir audio/se/
 * @parent SuccessSE
 * 
 * @param volume
 * @text 音量
 * @desc 音量。
 * @type number
 * @default 90
 * @parent SuccessSE
 * 
 * @param pitch
 * @text ピッチ
 * @desc ピッチ。
 * @type number
 * @default 100
 * @parent SuccessSE
 * 
 * @param pan
 * @text 位相
 * @desc 位相。
 * @type number
 * @default 0
 * @max 100
 * @min -100
 * @parent SuccessSE
 * 
 * @param GoldSuccessSE
 * @text お金盗み成功時のSE設定
 * @default ------------------------------
 * 
 * @param StealGoldSuccessSE
 * @text お金盗み成功時SE
 * @desc お金盗み成功時のSE
 * @type file
 * @dir audio/se/
 * @parent GoldSuccessSE
 * 
 * @param G_volume
 * @text 音量
 * @desc 音量。
 * @type number
 * @default 90
 * @parent GoldSuccessSE
 * 
 * @param G_pitch
 * @text ピッチ
 * @desc ピッチ。
 * @type number
 * @default 100
 * @parent GoldSuccessSE
 * 
 * @param G_pan
 * @text 位相
 * @desc 位相。
 * @type number
 * @default 0
 * @max 100
 * @min -100
 * @parent GoldSuccessSE
 * 
 * 
 */ 
/*~struct~stolenItems:ja
 * 
 * @param stolenItemId
 * @text 盗まれるアイテムID
 * @desc 敵から盗まれるアイテムIDです。
 * @type item
 * 
 * @param weight
 * @text 重み
 * @desc 盗まれるアイテムの頻度を指定します。数値が高い程盗まれやすくなります。
 * @type number
 * @default 5
 * 
 * @param stolenSwitch
 * @text スイッチ
 * @desc アイテムが盗まれる条件となるスイッチを指定します。0で条件なし。
 * @type switch
 * @default 0
 * 
 */

var Imported = Imported || {};
Imported.NUUN_StealableItems = true;

(() => {
    class Nuun_PluginParams_StealableItems {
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

    window.Nuun_PluginParams_StealableItems = Nuun_PluginParams_StealableItems;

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

    const params = Nuun_PluginParams_StealableItems.getPluginParams(document.currentScript);
    const pluginName = params.pluginName;

    function NuunStealableItemsManager() {
        throw new Error("This is a static class");
    }

    window.NuunStealableItemsManager = NuunStealableItemsManager;

    NuunStealableItemsManager.stealText = [];

    NuunStealableItemsManager.params = function(code) {
        switch (code) {
            case 0:
                return params.StealMode;
            case 1:
                return params.StealCount;
            case 2:
                return params.StealProcess;
            case 3:
                return params.NotStealName;
            case 4:
                return params.NonStealName;
            case 5:
                return params.NonStealGoldName;
            case 6:
                return params.GetStealName;
            case 7:
                return params.StolenName;
            case 8:
                return params.StolenItemDrop;
            case 9:
                return params.stolenItems;
            case 10:
                return params.StolenGoldDrop;
            case 11:
                return params.StealCountVariable;
            case 12:
                return params.StolenCountVariable;
            case 13:
                return params.StealGoldSumVariable;
            case 14:
                return params.StolenGoldSumVariable;
            case 30:
                return params.StealSuccessSE;
            case 31:
                return params.volume;
            case 32:
                return params.pitch;
            case 33:
                return params.pan;
            case 35:
                return params.StealGoldSuccessSE;
            case 36:
                return params.G_volume;
            case 37:
                return params.G_pitch;
            case 38:
                return params.G_pan;
        }
    };

    NuunStealableItemsManager.stealMode = function(type) {
        const jp = $gameSystem.isJapanese();
        switch (type) {
            case 'notSteal':
                return this.params(3) || (jp ? '%2から何も盗めなかった！' : 'Failed to steal anything from %2!');
            case 'nonSteal':
                return this.params(4) || (jp ? '%2は何も持っていない！' : '%2 has nothing to steal!');
            case 'nonStealGold':
                return this.params(5) || (jp ? '%2はお金を持っていない！' : '%2 has no gold!');
            case 'getSteal':
            case 'getGold':
                return this.params(6) || (jp ? '%2から%3を盗んだ！' : 'Stole %3 from %2!');
            case 'stolenName':
            case 'stolenGold':
                return this.params(7) || (jp ? '%2から%3を盗み取った！' : '%1 stole %3 from %2!');
        }
    };

    NuunStealableItemsManager.getMetaCode = function(object, method) {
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

    NuunStealableItemsManager.getMetaCodeList = function(object, method) {
        const meta = object.meta[method];
        if (!meta || meta === true) return null;
        if (meta.indexOf('[') >= 0) {
            const log = ($gameSystem.isJapanese() ? "パラメータに[]が含まれています。[]を外して記入して下さい。" : "The parameter contains []. Please remove the [] and enter it.");
            throw ["ParameterError", log];
        }
        return meta.split(',');
    };
    
    NuunStealableItemsManager.getStealVariance = function(count, variance) {
        const amp = Math.floor(Math.max(Math.abs(count) * (Number(variance) || 0) / 100, 0));
        const v = Math.randomInt(amp + 1) + Math.randomInt(amp + 1) - amp;
        return Math.max((count >= 0 ? count + v : count - v), 0);
    };

    NuunStealableItemsManager.push = function(text) {
        this.stealText.push(text);
    };

    NuunStealableItemsManager.stealFirstMatchingItem = function() {
        return this.params(2) === 0;
    };

    NuunStealableItemsManager.stolenItems = function() {
        return this.params(9) || [];
    };

    NuunStealableItemsManager.isStealSuccessSE = function() {
        return !!this.params(30);
    };

    NuunStealableItemsManager.getStealSuccessSE = function() {
        return {"name":this.params(30),"volume":this.params(31),"pitch":this.params(32),"pan":this.params(33)};
    };

    NuunStealableItemsManager.isStealGoldSuccessSE = function() {
        return !!this.params(35);
    };

    NuunStealableItemsManager.getStealGoldSuccessSE = function() {
        return {"name":this.params(35),"volume":this.params(36),"pitch":this.params(37),"pan":this.params(38)};
    };

    const _Game_System_initialize = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        _Game_System_initialize .call(this);
        this._stealCount = 0;//変数に入れられるようにする
        this._stealGoldSum = 0;
        this._stolenCount = 0;
        this._stolenGoldSum = 0;
    };

    Game_System.prototype.onBattleSteal = function() {
        this._stealCount = this._stealCount || 0
        this._stealCount++;
        const variableId = NuunStealableItemsManager.params(11);
        if (variableId > 0) {
            $gameVariables.setValue(variableId, this._stealCount);
        }
    };
    
    Game_System.prototype.getBattleSteal = function() {
        return this._stealCount || 0;
    };
    
    Game_System.prototype.onBattleStealGold = function(gold) {
        this._stealGoldSum = this._stealGoldSum || 0;
        this._stealGoldSum += gold;
        const variableId = NuunStealableItemsManager.params(13);
        if (variableId > 0) {
            $gameVariables.setValue(variableId, this._stealGoldSum);
        }
    };

    Game_System.prototype.getBattleStealGold = function() {
        return this._stealGoldSum || 0;
    };
    
    Game_System.prototype.onBattleStolen = function() {
        this._stolenCount = this._stolenCount || 0;
        this._stolenCount++;
        const variableId = NuunStealableItemsManager.params(12);
        if (variableId > 0) {
            $gameVariables.setValue(variableId, this._stolenCount);
        }
    };
    
    Game_System.prototype.getBattleStolen = function() {
        return this._stolenCount || 0;
    };
    
    Game_System.prototype.onBattleStolenGold = function(gold) {
        this._stolenGoldSum = this._stolenGoldSum || 0;
        this._stolenGoldSum += gold;
        const variableId = NuunStealableItemsManager.params(14);
        if (variableId > 0) {
            $gameVariables.setValue(variableId, this._stolenGoldSum);
        }
    };
    
    Game_System.prototype.getBattleStolenGold = function() {
        return this._stolenGoldSum || 0;
    };
    
    Game_System.prototype.stolenSwitch = function(item){
        return (item.stolenSwitch > 0 ? $gameSwitches.value(item.stolenSwitch) : true);
    };


    const _Game_Action_applyItemUserEffect = Game_Action.prototype.applyItemUserEffect;
    Game_Action.prototype.applyItemUserEffect = function(target) {
        this.applySteal(target);
        _Game_Action_applyItemUserEffect.apply(this, arguments);
    };

    Game_Action.prototype.applySteal = function(target) {
        if (target.result().isHit()) {
            if (target.isEnemy() && !this.subject().isEnemy()) {
                if (this.item().meta.stealSkill){
                    this.stealItems(target);
                }
                if (this.item().meta.goldStealSkill){
                    this.stealGold(target);
                }
            } else if (target.isActor() && !this.subject().isActor()) {
                if (this.item().meta.stealSkill){
                    this.stolenItem(target);
                }
                if (this.item().meta.goldStealSkill || this.item().meta.goldStealSkillRate){
                    this.stolenGold(target);
                }
            }
        }
    };

    Game_Action.prototype.stealItems = function(target){
        const stealItem = this.makeStealItems(target);
        if (stealItem) {
            this.getStealItems(target, stealItem);
        } else {
            if (!target.isStealItems()) {
                this.subject().result().pushSteal(null, 'nonSteal');
            } else {
                this.subject().result().pushSteal(null, 'notSteal');
            }
        }
        this.makeSuccess(target);
    };

    Game_Action.prototype.stealGold = function(target){
        const stealItem = this.makeStealGold(target);
        if (stealItem) {
            this.getStealGold(target, stealItem);
        } else {
            if (!target.isStealGold()) {
                this.subject().result().pushGoldSteal(null, 'nonStealGold');
            } else {
                this.subject().result().pushGoldSteal(null, 'notSteal');
            }
        }
        this.makeSuccess(target);
    };

    Game_Action.prototype.stolenItem = function(target){
        const item = this.getStolenItem(target);
        this.subject().keepStolenItem(item);
        if (item) {
            this.lostStolenItem(target, item);
        } else {
            this.subject().result().pushSteal(null, 'notSteal');
        }
        this.makeSuccess(target);
    };

    Game_Action.prototype.stolenGold = function(target){
        const gold = this.getLostStolenGold(target);
        this.subject().keepStolenGold(gold);
        if ($gameParty._gold <= 0) {
            this.subject().result().pushGoldSteal(null, 'nonStealGold');
        } else if (gold) {
            this.lostStolenGold(target, gold);
        } else {
            this.subject().result().pushGoldSteal(null, 'notSteal');
        }
        this.makeSuccess(target);
    };

    Game_Action.prototype.getStolenItem = function(target){
        let weightSum = 0;
        let getItem = null;
        if (this.getStolenRate(target)) {
            let stolenItemList = NuunStealableItemsManager.stolenItems().reduce(function(r, item) {
                if($gameParty._items[item.stolenItemId] > 0 && $gameSystem.stolenSwitch(item)) {
                    weightSum += item.weight;
                    r.push(item)
                }
                return r;
            },[]);
            const value = Math.random() * weightSum;
            const stolenLength = stolenItemList.length;
            let probability = 0.0;
            let i = 0;
            if (stolenLength > 0){
                while(stolenLength > i){
                    probability += stolenItemList[i].weight;
                    if(probability > value){
                        getItem = $dataItems[stolenItemList[i].stolenItemId];
                        $gameSystem.onBattleStolen();
                        break;
                    }
                    i++;
                }
            }
            return getItem;
        }
    };

    Game_Action.prototype.getLostStolenGold = function(target){
        const stolenGold = this.lostStolenGoldMode();
        let gold = 0;
        if (this.getStolenGoldRate(target, stolenGold[0])) {
            if(stolenGold[2] === 1){
                gold = Math.floor($gameParty.gold() * Math.min(stolenGold[1], 100) / 100);
            } else {
                gold = Math.min(stolenGold[1], $gameParty._gold);
            }
            gold = Math.max(0, gold || 0);
            $gameSystem.onBattleStolenGold(gold);
        }
        return gold;
    };
    
    Game_Action.prototype.getStealItems = function(target, item){
        $gameParty.gainItem(item, 1);
        if(NuunStealableItemsManager.isStealSuccessSE()) {
            AudioManager.playSe(NuunStealableItemsManager.getStealSuccessSE());
        }
        this.subject().result().pushSteal(item, 'getSteal');
    };

    Game_Action.prototype.getStealGold = function(target, gold){
        $gameParty.gainGold(gold);
        const itemName = gold + TextManager.currencyUnit;
        if(NuunStealableItemsManager.isStealGoldSuccessSE()) {
            AudioManager.playSe(NuunStealableItemsManager.getStealGoldSuccessSE());
        }
        this.subject().result().pushGoldSteal(itemName, 'getGold');
    };

    Game_Action.prototype.lostStolenItem = function(target, item){
        $gameParty.loseItem(item, 1)
        if(NuunStealableItemsManager.isStealSuccessSE()) {
            AudioManager.playSe(NuunStealableItemsManager.getStealSuccessSE());
        }
        this.subject().result().pushSteal(item, 'stolenName');
    };

    Game_Action.prototype.lostStolenGold = function(target, gold){
        $gameParty.loseGold(gold);
        const itemName = gold + TextManager.currencyUnit;
        if(NuunStealableItemsManager.isStealGoldSuccessSE()) {
            AudioManager.playSe(NuunStealableItemsManager.getStealGoldSuccessSE());
        }
        this.subject().result().pushGoldSteal(itemName, 'stolenGold');
    };

    Game_Action.prototype.makeStealItems = function(target){
        $gameSystem._stealIndex = 0;
        if (NuunStealableItemsManager.stealFirstMatchingItem()) {
            return this.firstItemSteal(target);
        } else {
            return this.allItemsSteal(target);
        }
    };

    Game_Action.prototype.makeStealGold = function(target){
        $gameSystem._stealIndex = 0;
        if (NuunStealableItemsManager.stealFirstMatchingItem()) {
            return this.firstGoldSteal(target);
        } else {
            return this.allGoldSteal(target);
        }
    };

    Game_Action.prototype.firstItemSteal = function(target){
        const list = target.getStealList();
        const index = list.findIndex(di => di && di.kind > 0 && di.kind < 4 && target.stealConditions(di) && this.getStealRate(target, di));
        if (index < 0) return;
        const di = list[index];
        const item = this.stealObject(di.kind, di.dataId);
        if (di.count > 0 && --di.count === 0) {
            list[index] = {dataId: 1, denominator: 1, kind: 0};
        }
        $gameSystem._stealIndex = index;
        $gameSystem.onBattleSteal();
        $gameTroop.stealItems.push(item);
        return item;
    };

    Game_Action.prototype.allItemsSteal = function(target){
        const list = target.getStealList();
        const stealId = target.stealRandomId();
        const index = list.findIndex(di => di && di.kind > 0 && di.kind < 4 && stealId === di.id);
        if (index < 0) return;
        const di = list[index];
        if (!target.stealConditions(di) || !this.getStealRate(target, di)) return;
        const item = this.stealObject(di.kind, di.dataId);
        if (di.count > 0 && --di.count === 0) {
            list[index] = {dataId: 1, denominator: 1, kind: 0};
        }
        $gameSystem._stealIndex = index;
        $gameSystem.onBattleSteal();
        $gameTroop.stealItems.push(item);
        return item;
    };

    Game_Action.prototype.firstGoldSteal = function(target){
        const list = target.getStealList();
        const index = list.findIndex(di => di && di.kind === 4 && target.stealConditions(di) && this.stealGoldRate(target, di));
        if (index < 0) return;
        const di = list[index];
        let gold = this.stealObject(di.kind, di.dataId);
        const data = NuunStealableItemsManager.getMetaCodeList(this.item(), "goldStealSkill");
        const amount = Number(data?.[1] ?? 0);
        let remove = false;
        if (amount > 0) {
            const variance = Number(data?.[2] ?? 0);
            const value = NuunStealableItemsManager.getStealVariance(amount, variance);
            gold = Math.min(gold, value);
            di.dataId -= gold;
            remove = di.dataId <= 0;
        } else {
            remove = NuunStealableItemsManager.params(0);
        }
        if (remove) {
            list[index] = {dataId: 0, denominator: 1, kind: 0};
        }
        if (gold > 0) {
            $gameSystem.onBattleStealGold(gold);
            $gameTroop.stealItems.push({money: gold});
        }
        return gold;
    };

    Game_Action.prototype.allGoldSteal = function(target){
        const list = target.getStealList();
        const stealId = target.stealGoldRandomId();
        const index = list.findIndex(di => di && di.kind === 4 && stealId === di.id);
        if (index < 0) return;
        const di = list[index];
        if (!target.stealConditions(di) || !this.stealGoldRate(target, di)) return;
        let gold = this.stealObject(di.kind, di.dataId);
        const data = NuunStealableItemsManager.getMetaCodeList(this.item(), "goldStealSkill");
        const amount = Number(data?.[1] ?? 0);
        let remove = false;
        if (amount > 0) {
            const variance = Number(data?.[2] ?? 0);
            const value = NuunStealableItemsManager.getStealVariance(amount, variance);
            gold = Math.min(gold, value);
            di.dataId -= gold;
            remove = di.dataId <= 0;
        } else {
            remove = NuunStealableItemsManager.params(0);
        }
        if (remove) {
            list[index] = {dataId: 0, denominator: 1, kind: 0};
        }
        if (gold > 0) {
            $gameSystem.onBattleStealGold(gold);
            $gameTroop.stealItems.push({money: gold});
        }
        return gold;
    };

    Game_Action.prototype.getStealRate = function(target, di){
        const rate = NuunStealableItemsManager.getMetaCode(this.item(), "stealSkill");
        const skillRate = Number(rate ?? 100) / 100;
        const luk = this.lukEffectRate(target);
        const subject = this.subject();
        return Math.random() < skillRate * subject.getStealBoostRate() * luk * (di.denominator * target.stealItemResistRate());
    };

    Game_Action.prototype.getStolenRate = function(target) {
        const rate = NuunStealableItemsManager.getMetaCode(this.item(), "stealSkill");
        const skillRate = Number(rate ?? 100) / 100;
        const luk = this.lukEffectRate(target);
        const subject = this.subject();
        return Math.random() < skillRate * subject.getStealBoostRate() * luk * target.stealItemResistRate();
    };

    Game_Action.prototype.stealGoldRate = function(target, di) {
        const list = NuunStealableItemsManager.getMetaCodeList(this.item(), "goldStealSkill");
        const data = list ? list.map(Number) : [];
        const skillRate = (data[0] ?? 100) / 100;
        const luk = this.lukEffectRate(target);
        const subject = this.subject();
        return Math.random() < skillRate * subject.getStealBoostRate() * luk * (di.denominator * target.stealItemResistRate());
    };

    Game_Action.prototype.getStolenGoldRate = function(target, rate) {
        const skillRate = rate / 100;
        const luk = this.lukEffectRate(target);
        const subject = this.subject();
        return Math.random() < skillRate * subject.getStealBoostRate() * luk * target.stealItemResistRate(); 
    };

    Game_Action.prototype.lostStolenGoldMode = function(){
        const mode = this.item().meta.goldStealSkillRate;
        let stolenGold = [];
        if (mode){
            stolenGold = NuunStealableItemsManager.getMetaCodeList(this.item(), "goldStealSkillRate") || [];
            stolenGold[2] = 1;
        } else {
            stolenGold = NuunStealableItemsManager.getMetaCodeList(this.item(), "goldStealSkill") || [];
            stolenGold[2] = 0;
        }
        return stolenGold;
    };

    Game_Action.prototype.stealObject = function(kind, dataId) {
        if (kind === 1) {
            return $dataItems[dataId];
        } else if (kind === 2) {
            return $dataWeapons[dataId];
        } else if (kind === 3) {
            return $dataArmors[dataId];
        } else if (kind === 4) {
            return dataId;
        } else {
            return null;
        }
    };

    Game_Enemy.prototype.stealObject = function(kind, dataId) {//モンスター図鑑
        if (kind === 1) {
            return $dataItems[dataId];
        } else if (kind === 2) {
            return $dataWeapons[dataId];
        } else if (kind === 3) {
            return $dataArmors[dataId];
        } else if (kind === 4) {
            return dataId;
            } else {
            return null;
        }
    };


    Game_BattlerBase.prototype.getStealRate = function() {
        return this.getStealBoostRate() * 100;
    };

    Game_BattlerBase.prototype.stealItemResistRate = function() {
        return this.traitObjects().reduce((r, trait) => {
            return r * (trait.meta.stealResist ? Number(NuunStealableItemsManager.getMetaCode(trait, "stealResist") || 0) / 100 : 1.0);
        }, 1.0);
    };

    Game_BattlerBase.prototype.getStealBoostRate = function() {
        return this.stealPercentBoost() + this.stealBoost();
    };

    Game_BattlerBase.prototype.stealBoost = function(){
        return this.traitObjects().reduce((r, trait) => {
            return r + (trait.meta.steal_sr ? Number(NuunStealableItemsManager.getMetaCode(trait, "steal_sr") || 0) / 100 : 0);
        }, 0.0);
    };
    
    Game_BattlerBase.prototype.stealPercentBoost = function(){
        return this.traitObjects().reduce((r, trait) => {
            return r * (trait.meta.steal_sr_Percent ? Number(NuunStealableItemsManager.getMetaCode(trait, "steal_sr_Percent") || 0) / 100 : 1.0);
        }, 1.0);
    };

    Game_BattlerBase.prototype.stealItemRate = function() {
        return this.traitObjects().reduce((r, trait) => {
            return r * (trait.meta.stealResist ? Number(NuunStealableItemsManager.getMetaCode(trait, "stealResist") || 0) / 100 : 1.0);
        }, 1.0);
    };
    
    const _Game_Enemy_initMembers = Game_Enemy.prototype.initMembers;
    Game_Enemy.prototype.initMembers = function() {
        _Game_Enemy_initMembers.call(this);
        this._stealItems = [];
        this._keepStolenItem = [];
        this._keepStolenGold = 0;
    };

    const _Game_Enemy_gold = Game_Enemy.prototype.gold;
    Game_Enemy.prototype.gold = function() {
        return _Game_Enemy_gold.call(this) + this._keepStolenGold;
    };

    const _Game_Enemy_makeDropItems = Game_Enemy.prototype.makeDropItems;
    Game_Enemy.prototype.makeDropItems = function() {
        let dropItems = _Game_Enemy_makeDropItems.call(this);
        if(this._keepStolenItem.length > 0){
        this._keepStolenItem.forEach(di => {
                dropItems.push(this.itemObject(di.kind, di.dataId));
            });
        }
        return dropItems;
    };

    const _Game_Enemy_setup = Game_Enemy.prototype.setup;
    Game_Enemy.prototype.setup = function(enemyId, x, y) {
        _Game_Enemy_setup.call(this,enemyId, x, y);
        this.stealSetup();
    };

    Game_Enemy.prototype.stealSetup = function() {
        const re = /<steal\s*([IWAM]):\s*([^>\r\n]*)>/g;
        while(true) {
            let match = re.exec(this.enemy().note);
            if (match) {
                let data = match[2].split(',');
                switch (match[1]) {
                    case 'I':
                        this._stealItems.push({dataId: parseInt(data[0]), denominator: parseInt(data[1]) / 100, kind:1, cond: data[2], mode: parseInt(data[3]), count: this.getStealData(1, parseInt(data[0]))});
                        break;
                    case 'W':
                        this._stealItems.push({dataId: parseInt(data[0]), denominator: parseInt(data[1]) / 100, kind:2, cond: data[2], mode: parseInt(data[3]), count: this.getStealData(2, parseInt(data[0]))});
                        break;
                    case 'A':
                        this._stealItems.push({dataId: parseInt(data[0]), denominator: parseInt(data[1]) / 100, kind:3, cond: data[2], mode: parseInt(data[3]), count: this.getStealData(3, parseInt(data[0]))});
                        break;
                    case 'M':
                        this._stealItems.push({dataId: parseInt(data[0]), denominator: parseInt(data[1]) / 100, kind:4, cond: data[2], mode: parseInt(data[3]), count: 0});
                        break;
                }
            } else {
                return;
            }
        }
    };

    Game_Enemy.prototype.getStealData = function(kind, dataId) {
        const data = this.stealCountTag(kind, dataId);
        if (!data || data === true) return NuunStealableItemsManager.params(1) ?? 1;
        const [count, variance] = data.split(',').map(Number);
        if (count === 0) return 0;
        return Math.max(1, NuunStealableItemsManager.getStealVariance(count, variance));
    };

    Game_Enemy.prototype.stealCountTag = function(kind, dataId) {
        if (kind === 1) {
            return this.enemy().meta["Steal_I_" + dataId];
        } else if (kind === 2) {
            return this.enemy().meta["Steal_W_" + dataId];
        } else if (kind === 3) {
            return this.enemy().meta["Steal_A_" + dataId];
        } else if (kind === 4) {
            return null;
        } else {
            return null;
        }
    };

    Game_Enemy.prototype.stealRandomId = function() {
        let i = 0;
        this._stealItems.forEach(di => {
            if (di.kind > 0 && di.kind < 4) {
                di.id = i;
                i++;
            }
        });
        return Math.randomInt(i);
    };

    Game_Enemy.prototype.stealGoldRandomId = function() {
        let i = 0;
        this._stealItems.forEach(di => {
            if (di.kind === 4) {
                di.id = i;
                i++;
            }
        });
        return Math.randomInt(i);
    };

    Game_Enemy.prototype.getStealList = function() {
        return this._stealItems;
    };

    Game_Enemy.prototype.isStealItems = function() {
        return this._stealItems.length > 0 && this._stealItems.some(item => item.kind > 0 && item.kind <= 3);
    };
    
    Game_Enemy.prototype.isStealGold = function() {
        return this._stealItems.length > 0 && this._stealItems.some(item => item.kind === 4);
    };
    
    Game_Enemy.prototype.keepStolenItem = function(item) {
        if (NuunStealableItemsManager.params(8) && item){
            this._keepStolenItem.push({dataId: item.id, denominator: 1.0, kind: 1});
        }
    };
    
    Game_Enemy.prototype.keepStolenGold = function(gold) {
        if (NuunStealableItemsManager.params(10) && gold > 0){
            this._keepStolenGold += gold;
        }
    };

    Game_Enemy.prototype.stealConditions = function(di){
        if (Imported.NUUN_ConditionsBase && di.cond) {
            const action = $gameTemp.getActionData();
            const condTag = 'Steal' + String(di.cond).trim();
            const mode = di.mode || 0;
            return action.subject.getTriggerConditions(this.enemy(), this, condTag, 'Target' + condTag, 'Party' + condTag, 'Troop' + condTag, action.action, action.damage, mode);
        } else {
            return true;
        }
    };


    const _Game_Troop_clear = Game_Troop.prototype.clear
    Game_Troop.prototype.clear = function() {
        _Game_Troop_clear.call(this);
        this.stealItems = [];
    };

    Game_Troop.prototype.getStealItems = function() {
        return this.stealItems;
    };

    const _Game_ActionResult_clear = Game_ActionResult.prototype.clear;
    Game_ActionResult.prototype.clear = function() {
        _Game_ActionResult_clear.call(this);
        this.stealResult = [];
    };

    Game_ActionResult.prototype.pushSteal = function(item, type) {
        const result = {};
        if (item) {
            result.name = item.name;
            result.id = item.id;
            result.iconIndex = item.iconIndex;
            if (Imported.NUUN_popUp) {
                result.popupText = this.stealPopupText(type);//ポップアッププラグイン
            }
        } else {
            result.name = null;
            result.id = 0;
            result.iconIndex = 0;
        }
        result.text = NuunStealableItemsManager.stealMode(type);
        result.type = type;
        this.stealResult.push(result);
    };

    Game_ActionResult.prototype.pushGoldSteal = function(gold, type) {
        const result = {};
        if (gold) {
            result.name = gold;
            result.iconIndex = 0;
            if (Imported.NUUN_popUp) {
                result.popupText = this.stealPopupText(type);//ポップアッププラグイン
            }
        } else {
            result.name = gold;
            result.iconIndex = 0;
        }
        result.id = 0;
        result.text = NuunStealableItemsManager.stealMode(type);
        result.type = type;
        this.stealResult.push(result);
    };

    const _Window_BattleLog_displayActionResults = Window_BattleLog.prototype.displayActionResults;
    Window_BattleLog.prototype.displayActionResults = function(subject, target) {
        if (target.result().used) {
            this.setDisplaySteal(subject, target);
        }
        _Window_BattleLog_displayActionResults.apply(this, arguments);
    };

    Window_BattleLog.prototype.setDisplaySteal = function(subject, target) {
        const result = subject.result();
        NuunStealableItemsManager.stealText = [];
        result.stealResult.forEach(steal => {
            NuunStealableItemsManager.push(steal.text.format(subject.name(), target.name(), steal.name));
            if ((Imported.NUUN_popUp || Imported.NUUN_PopupEx) && steal.name) {
                this.stealPopup(target, steal);
            }
        })
    };

    const _Window_BattleLog_displayFailure = Window_BattleLog.prototype.displayFailure;
    Window_BattleLog.prototype.displayFailure = function(target) {
        _Window_BattleLog_displayFailure.apply(this, arguments);
        if (target.result().used) {
            this.displaySteal(target);
        }
    };

    Window_BattleLog.prototype.displaySteal = function(target) {
        NuunStealableItemsManager.stealText.forEach(text => {
            this.push("addText", text);
            this.push("pushBaseLine");
        });
    };

})();
