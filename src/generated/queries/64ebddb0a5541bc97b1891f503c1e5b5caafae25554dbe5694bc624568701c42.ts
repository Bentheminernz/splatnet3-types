import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Badge, BestNine, BestNineRankingHolder, BestNineRankingHolderConnection, BestNineRankingSeason, Color, Image, Nameplate, NameplateBackground, Player, Weapon, WeaponPowerOrder, WeaponPowerOrderConnection } from '../../types.js';

/**
 * 64ebddb0a5541bc97b1891f503c1e5b5caafae25554dbe5694bc624568701c42 WeaponRankingDetail_Ranking_RefetchQuery
 *
 * query WeaponRankingDetail_Ranking_RefetchQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface WeaponRankingDetail_Ranking_RefetchQuery_64ebddb {
    node: /** unknown type */ OperationFieldType<'WeaponRankingDetail_Ranking_RefetchQuery', 'node', ({
        __typename: string;
        id: UnknownScalarType | null;
    }) & (/** BestNineRankingSeason */ {
        ranking: /** BestNineRankingHolderConnection */ LinkedFieldType<BestNineRankingSeason, 'ranking', {
            nodes: /** BestNineRankingHolder */ LinkedFieldType<BestNineRankingHolderConnection, 'nodes', ({
                id: BestNineRankingHolder['id'];
                bestNine: /** BestNine */ LinkedFieldType<BestNineRankingHolder, 'bestNine', {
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
                    weaponPowerOrders9: /** WeaponPowerOrderConnection */ LinkedFieldType<BestNine, 'weaponPowerOrders', {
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
                name: BestNineRankingHolder['name'];
                nameId: BestNineRankingHolder['nameId'];
                rank: BestNineRankingHolder['rank'];
                rankDiff: BestNineRankingHolder['rankDiff'];
            }) & (/** Player */ {
                __isPlayer: 'Player';
                byname: Player['byname'];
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
            }), true>;
        }, false>;
    }) & ({
        __typename: 'BestNineRankingSeason';
    })>;
}

export default WeaponRankingDetail_Ranking_RefetchQuery_64ebddb;
export { WeaponRankingDetail_Ranking_RefetchQuery_64ebddb };
