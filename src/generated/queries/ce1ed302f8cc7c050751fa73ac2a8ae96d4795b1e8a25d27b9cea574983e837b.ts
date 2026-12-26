import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, SideOrderChipCategoryGroup, SideOrderChipUsageRate, SideOrderDroneAction, SideOrderEnemy, SideOrderPalette, SideOrderRecord, SideOrderTryResult, SideOrderTryResultConnection, SpecialWeapon, SubWeapon, Weapon } from '../../types.js';

/**
 * ce1ed302f8cc7c050751fa73ac2a8ae96d4795b1e8a25d27b9cea574983e837b SideOrderRecordChallengeQuery
 *
 * query SideOrderRecordChallengeQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface SideOrderRecordChallengeQuery_ce1ed30 {
    sideOrderRecord: /** SideOrderRecord */ OperationFieldType<'SideOrderRecordChallengeQuery', 'sideOrderRecord', {
        chipUsageRates: /** SideOrderChipUsageRate */ LinkedFieldType<SideOrderRecord, 'chipUsageRates', {
            __typename: 'SideOrderChipUsageRate';
            chipCategoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipUsageRate, 'chipCategoryGroup', {
                id: SideOrderChipCategoryGroup['id'];
                group: SideOrderChipCategoryGroup['group'];
                image: /** Image */ LinkedFieldType<SideOrderChipCategoryGroup, 'image', {
                    url: Image['url'];
                }, false>;
                name: SideOrderChipCategoryGroup['name'];
            }, false>;
            usageRate: SideOrderChipUsageRate['usageRate'];
        }, true>;
        highestScoreTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderRecord, 'highestScoreTryResult', {
            id: SideOrderTryResult['id'];
            cause: SideOrderTryResult['cause'];
            clearTimeSec: SideOrderTryResult['clearTimeSec'];
            enemy: /** SideOrderEnemy */ LinkedFieldType<SideOrderTryResult, 'enemy', {
                id: SideOrderEnemy['id'];
                image: /** Image */ LinkedFieldType<SideOrderEnemy, 'image', {
                    url: Image['url'];
                }, false>;
                isPortal: SideOrderEnemy['isPortal'];
                name: SideOrderEnemy['name'];
            }, false>;
            floor: SideOrderTryResult['floor'];
            nextTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderTryResult, 'nextTryResult', {
                id: SideOrderTryResult['id'];
            }, false>;
            palette: /** SideOrderPalette */ LinkedFieldType<SideOrderTryResult, 'palette', {
                id: SideOrderPalette['id'];
                weapon: /** Weapon */ LinkedFieldType<SideOrderPalette, 'weapon', {
                    id: Weapon['id'];
                    image: /** Image */ LinkedFieldType<Weapon, 'image', {
                        url: Image['url'];
                    }, false>;
                    name: Weapon['name'];
                }, false>;
            }, false>;
            playedTime: SideOrderTryResult['playedTime'];
            previousTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderTryResult, 'previousTryResult', {
                id: SideOrderTryResult['id'];
            }, false>;
            primaryChipUsageRate: /** SideOrderChipUsageRate */ LinkedFieldType<SideOrderTryResult, 'primaryChipUsageRate', {
                __typename: 'SideOrderChipUsageRate';
                chipCategoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipUsageRate, 'chipCategoryGroup', {
                    id: SideOrderChipCategoryGroup['id'];
                    group: SideOrderChipCategoryGroup['group'];
                }, false>;
                usageRate: SideOrderChipUsageRate['usageRate'];
            }, false>;
            result: SideOrderTryResult['result'];
            score: SideOrderTryResult['score'];
            secondaryChipUsageRate: /** SideOrderChipUsageRate */ LinkedFieldType<SideOrderTryResult, 'secondaryChipUsageRate', {
                __typename: 'SideOrderChipUsageRate';
                chipCategoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipUsageRate, 'chipCategoryGroup', {
                    id: SideOrderChipCategoryGroup['id'];
                    group: SideOrderChipCategoryGroup['group'];
                }, false>;
                usageRate: SideOrderChipUsageRate['usageRate'];
            }, false>;
            slots: /** SideOrderDroneAction */ LinkedFieldType<SideOrderTryResult, 'slots', {
                image: /** Image */ LinkedFieldType<SideOrderDroneAction, 'image', {
                    url: Image['url'];
                }, false>;
                isEmpty: SideOrderDroneAction['isEmpty'];
                name: SideOrderDroneAction['name'];
            }, true>;
            specialWeapon: /** SpecialWeapon */ LinkedFieldType<SideOrderTryResult, 'specialWeapon', {
                id: SpecialWeapon['id'];
                image: /** Image */ LinkedFieldType<SpecialWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SpecialWeapon['name'];
            }, false>;
            subWeapon: /** SubWeapon */ LinkedFieldType<SideOrderTryResult, 'subWeapon', {
                id: SubWeapon['id'];
                image: /** Image */ LinkedFieldType<SubWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SubWeapon['name'];
            }, false>;
        }, false>;
        tryResults: /** SideOrderTryResultConnection */ LinkedFieldType<SideOrderRecord, 'tryResults', {
            nodes: /** SideOrderTryResult */ LinkedFieldType<SideOrderTryResultConnection, 'nodes', {
                id: SideOrderTryResult['id'];
                cause: SideOrderTryResult['cause'];
                clearTimeSec: SideOrderTryResult['clearTimeSec'];
                enemy: /** SideOrderEnemy */ LinkedFieldType<SideOrderTryResult, 'enemy', {
                    id: SideOrderEnemy['id'];
                    image: /** Image */ LinkedFieldType<SideOrderEnemy, 'image', {
                        url: Image['url'];
                    }, false>;
                    isPortal: SideOrderEnemy['isPortal'];
                    name: SideOrderEnemy['name'];
                }, false>;
                floor: SideOrderTryResult['floor'];
                nextTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderTryResult, 'nextTryResult', {
                    id: SideOrderTryResult['id'];
                }, false>;
                palette: /** SideOrderPalette */ LinkedFieldType<SideOrderTryResult, 'palette', {
                    id: SideOrderPalette['id'];
                    weapon: /** Weapon */ LinkedFieldType<SideOrderPalette, 'weapon', {
                        id: Weapon['id'];
                        image: /** Image */ LinkedFieldType<Weapon, 'image', {
                            url: Image['url'];
                        }, false>;
                        name: Weapon['name'];
                    }, false>;
                }, false>;
                previousTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderTryResult, 'previousTryResult', {
                    id: SideOrderTryResult['id'];
                }, false>;
                primaryChipUsageRate: /** SideOrderChipUsageRate */ LinkedFieldType<SideOrderTryResult, 'primaryChipUsageRate', {
                    __typename: 'SideOrderChipUsageRate';
                    chipCategoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipUsageRate, 'chipCategoryGroup', {
                        id: SideOrderChipCategoryGroup['id'];
                        group: SideOrderChipCategoryGroup['group'];
                    }, false>;
                    usageRate: SideOrderChipUsageRate['usageRate'];
                }, false>;
                result: SideOrderTryResult['result'];
                score: SideOrderTryResult['score'];
                secondaryChipUsageRate: /** SideOrderChipUsageRate */ LinkedFieldType<SideOrderTryResult, 'secondaryChipUsageRate', {
                    __typename: 'SideOrderChipUsageRate';
                    chipCategoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipUsageRate, 'chipCategoryGroup', {
                        id: SideOrderChipCategoryGroup['id'];
                        group: SideOrderChipCategoryGroup['group'];
                    }, false>;
                    usageRate: SideOrderChipUsageRate['usageRate'];
                }, false>;
                slots: /** SideOrderDroneAction */ LinkedFieldType<SideOrderTryResult, 'slots', {
                    image: /** Image */ LinkedFieldType<SideOrderDroneAction, 'image', {
                        url: Image['url'];
                    }, false>;
                    isEmpty: SideOrderDroneAction['isEmpty'];
                    name: SideOrderDroneAction['name'];
                }, true>;
                specialWeapon: /** SpecialWeapon */ LinkedFieldType<SideOrderTryResult, 'specialWeapon', {
                    id: SpecialWeapon['id'];
                    image: /** Image */ LinkedFieldType<SpecialWeapon, 'image', {
                        url: Image['url'];
                    }, false>;
                    name: SpecialWeapon['name'];
                }, false>;
                subWeapon: /** SubWeapon */ LinkedFieldType<SideOrderTryResult, 'subWeapon', {
                    id: SubWeapon['id'];
                    image: /** Image */ LinkedFieldType<SubWeapon, 'image', {
                        url: Image['url'];
                    }, false>;
                    name: SubWeapon['name'];
                }, false>;
            }, true>;
        }, false>;
    }>;
}

export default SideOrderRecordChallengeQuery_ce1ed30;
export { SideOrderRecordChallengeQuery_ce1ed30 };
