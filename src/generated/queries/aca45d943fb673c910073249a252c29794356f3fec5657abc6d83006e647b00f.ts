import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, PageInfo, PlayHistory, Weapon, WeaponCategory, WeaponCategoryUtilRatio, WeaponHistory, WeaponHistoryConnection, WeaponHistoryEdge, WeaponUtilRatio } from '../../types.js';

/**
 * aca45d943fb673c910073249a252c29794356f3fec5657abc6d83006e647b00f WeaponHistory_PaginationQuery
 *
 * query WeaponHistory_PaginationQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface WeaponHistory_PaginationQuery_aca45d9 {
    playHistory: /** PlayHistory */ OperationFieldType<'WeaponHistory_PaginationQuery', 'playHistory', ({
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
    }) & (/** LinkedHandle */ {})>;
}

export default WeaponHistory_PaginationQuery_aca45d9;
export { WeaponHistory_PaginationQuery_aca45d9 };
