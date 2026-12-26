import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { BestNine, BestNineRanking, BestNineRankingHolder, BestNineRankingHolderConnection, BestNineRankingPlayer, BestNineRankingSeason, BestNineRankingSeasonConnection, BestNineRankingSeasonEdge, Image, PageInfo, PlayHistory, SpecialWeapon, SpecialWeaponConnection, SubWeapon, SubWeaponConnection, Weapon, WeaponCategory, WeaponCategoryConnection, WeaponConnection, WeaponPowerOrder, WeaponPowerOrderConnection, WeaponRecordStats } from '../../types.js';

/**
 * a329d22727dbec795dcfa1fa93804756a62542dc0a96dfb94c0f710068a2eb38 WeaponQuery
 *
 * query WeaponQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface WeaponQuery_a329d22 {
    allWeapons: /** WeaponConnection */ OperationFieldType<'WeaponQuery', 'weapons', {
        nodes: /** Weapon */ LinkedFieldType<WeaponConnection, 'nodes', {
            id: Weapon['id'];
            image: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image2d: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image2dThumbnail: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image3d: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image3dThumbnail: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            name: Weapon['name'];
            specialWeapon: /** SpecialWeapon */ LinkedFieldType<Weapon, 'specialWeapon', {
                id: SpecialWeapon['id'];
                image: /** Image */ LinkedFieldType<SpecialWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SpecialWeapon['name'];
                specialWeaponId: SpecialWeapon['specialWeaponId'];
            }, false>;
            stats: /** WeaponRecordStats */ LinkedFieldType<Weapon, 'stats', {
                currentWeaponPowerOrder: /** WeaponPowerOrder */ LinkedFieldType<WeaponRecordStats, 'currentWeaponPowerOrder', {
                    id: WeaponPowerOrder['id'];
                    order: WeaponPowerOrder['order'];
                    weaponPower: WeaponPowerOrder['weaponPower'];
                }, false>;
                expToLevelUp: WeaponRecordStats['expToLevelUp'];
                level: WeaponRecordStats['level'];
                maxWeaponPower: WeaponRecordStats['maxWeaponPower'];
                paint: WeaponRecordStats['paint'];
                vibes: WeaponRecordStats['vibes'];
                win: WeaponRecordStats['win'];
            }, false>;
            subWeapon: /** SubWeapon */ LinkedFieldType<Weapon, 'subWeapon', {
                id: SubWeapon['id'];
                image: /** Image */ LinkedFieldType<SubWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SubWeapon['name'];
                subWeaponId: SubWeapon['subWeaponId'];
            }, false>;
            weaponCategory: /** WeaponCategory */ LinkedFieldType<Weapon, 'weaponCategory', {
                id: WeaponCategory['id'];
                weaponCategoryId: WeaponCategory['weaponCategoryId'];
            }, false>;
            weaponId: Weapon['weaponId'];
        }, true>;
    }>;
    bestNineRanking: /** BestNineRanking */ OperationFieldType<'WeaponQuery', 'bestNineRanking', ({
        currentPlayer: /** BestNineRankingPlayer */ LinkedFieldType<BestNineRanking, 'currentPlayer', {
            bestNine: /** BestNine */ LinkedFieldType<BestNineRankingPlayer, 'bestNine', {
                powerTotal: BestNine['powerTotal'];
                weaponPowerOrders: /** WeaponPowerOrderConnection */ LinkedFieldType<BestNine, 'weaponPowerOrders', {
                    nodes: /** WeaponPowerOrder */ LinkedFieldType<WeaponPowerOrderConnection, 'nodes', {
                        id: WeaponPowerOrder['id'];
                        weapon: /** Weapon */ LinkedFieldType<WeaponPowerOrder, 'weapon', {
                            id: Weapon['id'];
                            image: /** Image */ LinkedFieldType<Weapon, 'image', {
                                url: Image['url'];
                            }, false>;
                            name: Weapon['name'];
                        }, false>;
                    }, true>;
                }, false>;
            }, false>;
            name: BestNineRankingPlayer['name'];
            userIcon: /** Image */ LinkedFieldType<BestNineRankingPlayer, 'userIcon', {
                url: Image['url'];
            }, false>;
        }, false>;
        currentSeason: /** BestNineRankingSeason */ LinkedFieldType<BestNineRanking, 'currentSeason', {
            id: BestNineRankingSeason['id'];
            endTime: BestNineRankingSeason['endTime'];
            isCurrent: BestNineRankingSeason['isCurrent'];
            lastUpdateTime: BestNineRankingSeason['lastUpdateTime'];
            name: BestNineRankingSeason['name'];
            ranking: /** BestNineRankingHolderConnection */ LinkedFieldType<BestNineRankingSeason, 'ranking', {
                nodes: /** BestNineRankingHolder */ LinkedFieldType<BestNineRankingHolderConnection, 'nodes', {
                    __typename: 'BestNineRankingHolder';
                    id: BestNineRankingHolder['id'];
                }, true>;
            }, false>;
            startTime: BestNineRankingSeason['startTime'];
        }, false>;
        pastSeasons: /** BestNineRankingSeasonConnection */ LinkedFieldType<BestNineRanking, 'pastSeasons', {
            edges: /** BestNineRankingSeasonEdge */ LinkedFieldType<BestNineRankingSeasonConnection, 'edges', {
                cursor: BestNineRankingSeasonEdge['cursor'];
                node: /** BestNineRankingSeason */ LinkedFieldType<BestNineRankingSeasonEdge, 'node', {
                    __typename: 'BestNineRankingSeason';
                    id: BestNineRankingSeason['id'];
                    endTime: BestNineRankingSeason['endTime'];
                    name: BestNineRankingSeason['name'];
                    startTime: BestNineRankingSeason['startTime'];
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<BestNineRankingSeasonConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
    }) & (/** LinkedHandle */ {})>;
    ownedWeapons: /** WeaponConnection */ OperationFieldType<'WeaponQuery', 'weapons', {
        nodes: /** Weapon */ LinkedFieldType<WeaponConnection, 'nodes', {
            id: Weapon['id'];
            stats: /** WeaponRecordStats */ LinkedFieldType<Weapon, 'stats', {
                maxWeaponPower: WeaponRecordStats['maxWeaponPower'];
            }, false>;
        }, true>;
    }>;
    playHistory: /** PlayHistory */ OperationFieldType<'WeaponQuery', 'playHistory', {
        maxWeaponPowerTotal: PlayHistory['maxWeaponPowerTotal'];
    }>;
    specialWeapons: /** SpecialWeaponConnection */ OperationFieldType<'WeaponQuery', 'specialWeapons', {
        nodes: /** SpecialWeapon */ LinkedFieldType<SpecialWeaponConnection, 'nodes', {
            id: SpecialWeapon['id'];
            image: /** Image */ LinkedFieldType<SpecialWeapon, 'image', {
                url: Image['url'];
            }, false>;
            name: SpecialWeapon['name'];
            specialWeaponId: SpecialWeapon['specialWeaponId'];
        }, true>;
    }>;
    subWeapons: /** SubWeaponConnection */ OperationFieldType<'WeaponQuery', 'subWeapons', {
        nodes: /** SubWeapon */ LinkedFieldType<SubWeaponConnection, 'nodes', {
            id: SubWeapon['id'];
            image: /** Image */ LinkedFieldType<SubWeapon, 'image', {
                url: Image['url'];
            }, false>;
            name: SubWeapon['name'];
            subWeaponId: SubWeapon['subWeaponId'];
        }, true>;
    }>;
    weaponCategories: /** WeaponCategoryConnection */ OperationFieldType<'WeaponQuery', 'weaponCategories', {
        nodes: /** WeaponCategory */ LinkedFieldType<WeaponCategoryConnection, 'nodes', {
            id: WeaponCategory['id'];
            image: /** Image */ LinkedFieldType<WeaponCategory, 'image', {
                url: Image['url'];
            }, false>;
            name: WeaponCategory['name'];
            weaponCategoryId: WeaponCategory['weaponCategoryId'];
        }, true>;
    }>;
    weaponRecords: /** WeaponConnection */ OperationFieldType<'WeaponQuery', 'weapons', {
        nodes: /** Weapon */ LinkedFieldType<WeaponConnection, 'nodes', {
            id: Weapon['id'];
            image2d: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image2dThumbnail: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image3d: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image3dThumbnail: /** Image */ LinkedFieldType<Weapon, 'image', {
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
            stats: /** WeaponRecordStats */ LinkedFieldType<Weapon, 'stats', {
                __typename: 'WeaponRecordStats';
                currentWeaponPowerOrder: /** WeaponPowerOrder */ LinkedFieldType<WeaponRecordStats, 'currentWeaponPowerOrder', {
                    id: WeaponPowerOrder['id'];
                    weaponPower: WeaponPowerOrder['weaponPower'];
                }, false>;
                expToLevelUp: WeaponRecordStats['expToLevelUp'];
                lastUsedTime: WeaponRecordStats['lastUsedTime'];
                level: WeaponRecordStats['level'];
                maxWeaponPower: WeaponRecordStats['maxWeaponPower'];
                paint: WeaponRecordStats['paint'];
                vibes: WeaponRecordStats['vibes'];
                win: WeaponRecordStats['win'];
            }, false>;
            subWeapon: /** SubWeapon */ LinkedFieldType<Weapon, 'subWeapon', {
                id: SubWeapon['id'];
                image: /** Image */ LinkedFieldType<SubWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SubWeapon['name'];
            }, false>;
            weaponId: Weapon['weaponId'];
        }, true>;
    }>;
}

export default WeaponQuery_a329d22;
export { WeaponQuery_a329d22 };
