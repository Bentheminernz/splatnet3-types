import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Badge, BestNine, BestNineRankingHolder, BestNineRankingHolderConnection, BestNineRankingSeason, Color, Image, Nameplate, NameplateBackground, Player, Weapon, WeaponPowerOrder, WeaponPowerOrderConnection } from '../../types.js';

/**
 * a9c97b7c1a9f73e30f51935a2562b48b1f47cc0bf008996473b632b9d2c62cc9 WeaponRankingDetailQuery
 *
 * query WeaponRankingDetailQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface WeaponRankingDetailQuery_a9c97b7 {
    node: /** unknown type */ OperationFieldType<'WeaponRankingDetailQuery', 'node', ({
        __typename: string;
        id: UnknownScalarType | null;
    }) & (/** BestNineRankingSeason */ {
        endTime: BestNineRankingSeason['endTime'];
        isCurrent: BestNineRankingSeason['isCurrent'];
        lastUpdateTime: BestNineRankingSeason['lastUpdateTime'];
        name: BestNineRankingSeason['name'];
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
        startTime: BestNineRankingSeason['startTime'];
    }) & ({
        __typename: 'BestNineRankingSeason';
    })>;
}

export default WeaponRankingDetailQuery_a9c97b7;
export { WeaponRankingDetailQuery_a9c97b7 };
