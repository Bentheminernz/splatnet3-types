import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { BestNine, BestNineSeasonHistory, Image, PageInfo, PlayHistory, SeasonHistory, SeasonHistoryConnection, SeasonHistoryEdge, Weapon, WeaponPowerOrder, WeaponPowerOrderConnection, XMatchSeasonHistory } from '../../types.js';

/**
 * 769f4a15251afa5066f7d6e0fa7ed892b682aec707c789a00391442a8224f089 XMatchHistory_PaginationQuery
 *
 * query XMatchHistory_PaginationQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface XMatchHistory_PaginationQuery_769f4a1 {
    playHistory: /** PlayHistory */ OperationFieldType<'XMatchHistory_PaginationQuery', 'playHistory', ({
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
    }) & (/** LinkedHandle */ {})>;
}

export default XMatchHistory_PaginationQuery_769f4a1;
export { XMatchHistory_PaginationQuery_769f4a1 };
