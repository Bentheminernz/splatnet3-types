import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Badge, BestNine, BestNineSeasonHistory, Color, CurrentPlayer, Gear, GearPower, Image, Nameplate, NameplateBackground, PageInfo, PlayHistory, PlayHistoryTrophyRecord, Player, SeasonHistory, SeasonHistoryConnection, SeasonHistoryEdge, SpecialWeapon, SubWeapon, Weapon, WeaponCategory, WeaponCategoryUtilRatio, WeaponHistory, WeaponHistoryConnection, WeaponHistoryEdge, WeaponPowerOrder, WeaponPowerOrderConnection, WeaponUtilRatio, XMatchMax, XMatchSeasonHistory } from '../../types.js';

/**
 * b51ef6f758787210b2dfa832edb8f4eb26758e5c83dda469c3cd31cb4293a73d HistoryRecordRefetchQuery
 *
 * query HistoryRecordRefetchQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface HistoryRecordRefetchQuery_b51ef6f {
    currentPlayer: /** CurrentPlayer */ OperationFieldType<'HistoryRecordRefetchQuery', 'currentPlayer', ({
        clothingGear: /** ClothingGear */ LinkedFieldType<CurrentPlayer, 'clothingGear', ({
        }) & (/** Gear */ {
            __isGear: 'Gear';
            additionalGearPowers: /** GearPower */ LinkedFieldType<Gear, 'additionalGearPowers', {
                image: /** Image */ LinkedFieldType<GearPower, 'image', {
                    url: Image['url'];
                }, false>;
                name: GearPower['name'];
            }, true>;
            image: /** Image */ LinkedFieldType<Gear, 'image', {
                url: Image['url'];
            }, false>;
            name: Gear['name'];
            primaryGearPower: /** GearPower */ LinkedFieldType<Gear, 'primaryGearPower', {
                image: /** Image */ LinkedFieldType<GearPower, 'image', {
                    url: Image['url'];
                }, false>;
                name: GearPower['name'];
            }, false>;
        }), false>;
        headGear: /** HeadGear */ LinkedFieldType<CurrentPlayer, 'headGear', ({
        }) & (/** Gear */ {
            __isGear: 'Gear';
            additionalGearPowers: /** GearPower */ LinkedFieldType<Gear, 'additionalGearPowers', {
                image: /** Image */ LinkedFieldType<GearPower, 'image', {
                    url: Image['url'];
                }, false>;
                name: GearPower['name'];
            }, true>;
            image: /** Image */ LinkedFieldType<Gear, 'image', {
                url: Image['url'];
            }, false>;
            name: Gear['name'];
            primaryGearPower: /** GearPower */ LinkedFieldType<Gear, 'primaryGearPower', {
                image: /** Image */ LinkedFieldType<GearPower, 'image', {
                    url: Image['url'];
                }, false>;
                name: GearPower['name'];
            }, false>;
        }), false>;
        name: CurrentPlayer['name'];
        shoesGear: /** ShoesGear */ LinkedFieldType<CurrentPlayer, 'shoesGear', ({
        }) & (/** Gear */ {
            __isGear: 'Gear';
            additionalGearPowers: /** GearPower */ LinkedFieldType<Gear, 'additionalGearPowers', {
                image: /** Image */ LinkedFieldType<GearPower, 'image', {
                    url: Image['url'];
                }, false>;
                name: GearPower['name'];
            }, true>;
            image: /** Image */ LinkedFieldType<Gear, 'image', {
                url: Image['url'];
            }, false>;
            name: Gear['name'];
            primaryGearPower: /** GearPower */ LinkedFieldType<Gear, 'primaryGearPower', {
                image: /** Image */ LinkedFieldType<GearPower, 'image', {
                    url: Image['url'];
                }, false>;
                name: GearPower['name'];
            }, false>;
        }), false>;
        userIcon: /** Image */ LinkedFieldType<CurrentPlayer, 'userIcon', {
            url: Image['url'];
        }, false>;
        weapon: /** Weapon */ LinkedFieldType<CurrentPlayer, 'weapon', {
            id: Weapon['id'];
            image: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            name: Weapon['name'];
            specialWeapon: /** SpecialWeapon */ LinkedFieldType<Weapon, 'specialWeapon', {
                id: SpecialWeapon['id'];
                image: /** Image */ LinkedFieldType<SpecialWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SpecialWeapon['name'];
            }, false>;
            subWeapon: /** SubWeapon */ LinkedFieldType<Weapon, 'subWeapon', {
                id: SubWeapon['id'];
                image: /** Image */ LinkedFieldType<SubWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SubWeapon['name'];
            }, false>;
        }, false>;
    }) & (/** Player */ {
        __isPlayer: 'Player';
        byname: Player['byname'];
        nameId: Player['nameId'];
        nameplate: /** Nameplate */ LinkedFieldType<Player, 'nameplate', {
            background: /** NameplateBackground */ LinkedFieldType<Nameplate, 'background', {
                id: NameplateBackground['id'];
                image: /** Image */ LinkedFieldType<NameplateBackground, 'image', {
                    url: Image['url'];
                }, false>;
                textColor: /** Color */ LinkedFieldType<NameplateBackground, 'textColor', {
                    r: Color['r'];
                    g: Color['g'];
                    b: Color['b'];
                    a: Color['a'];
                }, false>;
            }, false>;
            badges: /** Badge */ LinkedFieldType<Nameplate, 'badges', {
                id: Badge['id'];
                image: /** Image */ LinkedFieldType<Badge, 'image', {
                    url: Image['url'];
                }, false>;
            }, true>;
        }, false>;
    })>;
    playHistory: /** PlayHistory */ OperationFieldType<'HistoryRecordRefetchQuery', 'playHistory', ({
        allBadges: /** Badge */ LinkedFieldType<PlayHistory, 'badges', {
            id: Badge['id'];
            description: Badge['description'];
            image: /** Image */ LinkedFieldType<Badge, 'image', {
                url: Image['url'];
            }, false>;
        }, true>;
        badges: /** Badge */ LinkedFieldType<PlayHistory, 'badges', {
            __typename: 'Badge';
            id: Badge['id'];
        }, true>;
        bankaraMatchOpenPlayHistory: /** PlayHistoryTrophyRecord */ LinkedFieldType<PlayHistory, 'bankaraMatchOpenPlayHistory', {
            attend: PlayHistoryTrophyRecord['attend'];
            bronze: PlayHistoryTrophyRecord['bronze'];
            gold: PlayHistoryTrophyRecord['gold'];
            silver: PlayHistoryTrophyRecord['silver'];
        }, false>;
        currentTime: PlayHistory['currentTime'];
        frequentlyUsedWeapons: /** Weapon */ LinkedFieldType<PlayHistory, 'frequentlyUsedWeapons', {
            id: Weapon['id'];
            image: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            name: Weapon['name'];
        }, true>;
        gameStartTime: PlayHistory['gameStartTime'];
        leagueMatchPlayHistory: /** PlayHistoryTrophyRecord */ LinkedFieldType<PlayHistory, 'leagueMatchPlayHistory', {
            attend: PlayHistoryTrophyRecord['attend'];
            bronze: PlayHistoryTrophyRecord['bronze'];
            gold: PlayHistoryTrophyRecord['gold'];
            silver: PlayHistoryTrophyRecord['silver'];
        }, false>;
        maxBestNinePower: PlayHistory['maxBestNinePower'];
        maxBestNinePowerSeasonName: PlayHistory['maxBestNinePowerSeasonName'];
        maxBestNineRank: PlayHistory['maxBestNineRank'];
        maxBestNineRankSeasonName: PlayHistory['maxBestNineRankSeasonName'];
        maxWeaponPowerTotal: PlayHistory['maxWeaponPowerTotal'];
        paintPointTotal: PlayHistory['paintPointTotal'];
        rank: PlayHistory['rank'];
        recentBadges: /** Badge */ LinkedFieldType<PlayHistory, 'badges', {
            id: Badge['id'];
            description: Badge['description'];
            image: /** Image */ LinkedFieldType<Badge, 'image', {
                url: Image['url'];
            }, false>;
        }, true>;
        seasonHistories: /** SeasonHistoryConnection */ LinkedFieldType<PlayHistory, 'seasonHistories', {
            edges: /** SeasonHistoryEdge */ LinkedFieldType<SeasonHistoryConnection, 'edges', {
                cursor: SeasonHistoryEdge['cursor'];
                node: /** SeasonHistory */ LinkedFieldType<SeasonHistoryEdge, 'node', {
                    __typename: 'SeasonHistory';
                    id: SeasonHistory['id'];
                    bestNineHistory: /** BestNineSeasonHistory */ LinkedFieldType<SeasonHistory, 'bestNineHistory', {
                        __typename: 'BestNineSeasonHistory';
                        bestNine: /** BestNine */ LinkedFieldType<BestNineSeasonHistory, 'bestNine', {
                            powerTotal: BestNine['powerTotal'];
                            weaponPowerOrders: /** WeaponPowerOrderConnection */ LinkedFieldType<BestNine, 'weaponPowerOrders', {
                                nodes: /** WeaponPowerOrder */ LinkedFieldType<WeaponPowerOrderConnection, 'nodes', {
                                    id: WeaponPowerOrder['id'];
                                    order: WeaponPowerOrder['order'];
                                    weapon: /** Weapon */ LinkedFieldType<WeaponPowerOrder, 'weapon', {
                                        id: Weapon['id'];
                                        image: /** Image */ LinkedFieldType<Weapon, 'image', {
                                            url: Image['url'];
                                        }, false>;
                                        name: Weapon['name'];
                                    }, false>;
                                    weaponPower: WeaponPowerOrder['weaponPower'];
                                }, true>;
                            }, false>;
                        }, false>;
                        bestNineRankingSeasonId: BestNineSeasonHistory['bestNineRankingSeasonId'];
                        rank: BestNineSeasonHistory['rank'];
                    }, false>;
                    seasonName: SeasonHistory['seasonName'];
                    xMatchHistory: /** XMatchSeasonHistory */ LinkedFieldType<SeasonHistory, 'xMatchHistory', {
                        powerAr: XMatchSeasonHistory['powerAr'];
                        powerCl: XMatchSeasonHistory['powerCl'];
                        powerGl: XMatchSeasonHistory['powerGl'];
                        powerLf: XMatchSeasonHistory['powerLf'];
                        rankAr: XMatchSeasonHistory['rankAr'];
                        rankCl: XMatchSeasonHistory['rankCl'];
                        rankGl: XMatchSeasonHistory['rankGl'];
                        rankLf: XMatchSeasonHistory['rankLf'];
                        xRankingSeasonId: XMatchSeasonHistory['xRankingSeasonId'];
                    }, false>;
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<SeasonHistoryConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
        udemae: PlayHistory['udemae'];
        udemaeMax: PlayHistory['udemaeMax'];
        weaponHistories: /** WeaponHistoryConnection */ LinkedFieldType<PlayHistory, 'weaponHistories', {
            edges: /** WeaponHistoryEdge */ LinkedFieldType<WeaponHistoryConnection, 'edges', {
                cursor: WeaponHistoryEdge['cursor'];
                node: /** WeaponHistory */ LinkedFieldType<WeaponHistoryEdge, 'node', {
                    __typename: 'WeaponHistory';
                    endTime: WeaponHistory['endTime'];
                    isMonthly: WeaponHistory['isMonthly'];
                    seasonName: WeaponHistory['seasonName'];
                    startTime: WeaponHistory['startTime'];
                    weaponCategories: /** WeaponCategoryUtilRatio */ LinkedFieldType<WeaponHistory, 'weaponCategories', {
                        utilRatio: WeaponCategoryUtilRatio['utilRatio'];
                        weaponCategory: /** WeaponCategory */ LinkedFieldType<WeaponCategoryUtilRatio, 'weaponCategory', {
                            id: WeaponCategory['id'];
                            category: WeaponCategory['category'];
                            name: WeaponCategory['name'];
                        }, false>;
                        weapons: /** WeaponUtilRatio */ LinkedFieldType<WeaponCategoryUtilRatio, 'weapons', {
                            utilRatio: WeaponUtilRatio['utilRatio'];
                            weapon: /** Weapon */ LinkedFieldType<WeaponUtilRatio, 'weapon', {
                                id: Weapon['id'];
                                image: /** Image */ LinkedFieldType<Weapon, 'image', {
                                    url: Image['url'];
                                }, false>;
                                name: Weapon['name'];
                                weaponCategory: /** WeaponCategory */ LinkedFieldType<Weapon, 'weaponCategory', {
                                    id: WeaponCategory['id'];
                                    category: WeaponCategory['category'];
                                }, false>;
                            }, false>;
                        }, true>;
                    }, true>;
                    weapons: /** WeaponUtilRatio */ LinkedFieldType<WeaponHistory, 'weapons', {
                        utilRatio: WeaponUtilRatio['utilRatio'];
                        weapon: /** Weapon */ LinkedFieldType<WeaponUtilRatio, 'weapon', {
                            id: Weapon['id'];
                            image: /** Image */ LinkedFieldType<Weapon, 'image', {
                                url: Image['url'];
                            }, false>;
                            name: Weapon['name'];
                        }, false>;
                    }, true>;
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<WeaponHistoryConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
        weaponPowerMeasureNum: PlayHistory['weaponPowerMeasureNum'];
        winCountTotal: PlayHistory['winCountTotal'];
        xMatchMaxAr: /** XMatchMax */ LinkedFieldType<PlayHistory, 'xMatchMaxAr', {
            power: XMatchMax['power'];
            powerUpdateTime: XMatchMax['powerUpdateTime'];
            rank: XMatchMax['rank'];
            rankUpdateSeasonName: XMatchMax['rankUpdateSeasonName'];
        }, false>;
        xMatchMaxCl: /** XMatchMax */ LinkedFieldType<PlayHistory, 'xMatchMaxCl', {
            power: XMatchMax['power'];
            powerUpdateTime: XMatchMax['powerUpdateTime'];
            rank: XMatchMax['rank'];
            rankUpdateSeasonName: XMatchMax['rankUpdateSeasonName'];
        }, false>;
        xMatchMaxGl: /** XMatchMax */ LinkedFieldType<PlayHistory, 'xMatchMaxGl', {
            power: XMatchMax['power'];
            powerUpdateTime: XMatchMax['powerUpdateTime'];
            rank: XMatchMax['rank'];
            rankUpdateSeasonName: XMatchMax['rankUpdateSeasonName'];
        }, false>;
        xMatchMaxLf: /** XMatchMax */ LinkedFieldType<PlayHistory, 'xMatchMaxLf', {
            power: XMatchMax['power'];
            powerUpdateTime: XMatchMax['powerUpdateTime'];
            rank: XMatchMax['rank'];
            rankUpdateSeasonName: XMatchMax['rankUpdateSeasonName'];
        }, false>;
        xMatchRankAr: PlayHistory['xMatchRankAr'];
        xMatchRankCl: PlayHistory['xMatchRankCl'];
        xMatchRankGl: PlayHistory['xMatchRankGl'];
        xMatchRankLf: PlayHistory['xMatchRankLf'];
    }) & (/** LinkedHandle */ {}) & (/** LinkedHandle */ {})>;
}

export default HistoryRecordRefetchQuery_b51ef6f;
export { HistoryRecordRefetchQuery_b51ef6f };
