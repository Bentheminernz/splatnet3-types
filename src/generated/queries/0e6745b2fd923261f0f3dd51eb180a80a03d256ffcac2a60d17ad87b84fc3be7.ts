import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, SideOrderChipCategoryGroup, SideOrderChipUsageRate, SideOrderDroneAction, SideOrderEnemy, SideOrderPalette, SideOrderRecord, SideOrderTryResult, SideOrderTryResultConnection, SpecialWeapon, SubWeapon, Weapon } from '../../types.js';

/**
 * 0e6745b2fd923261f0f3dd51eb180a80a03d256ffcac2a60d17ad87b84fc3be7 SideOrderRecordChallengeRefetchQuery
 *
 * query SideOrderRecordChallengeRefetchQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface SideOrderRecordChallengeRefetchQuery_0e6745b {
    sideOrderRecord: /** SideOrderRecord */ OperationFieldType<'SideOrderRecordChallengeRefetchQuery', 'sideOrderRecord', {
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

export default SideOrderRecordChallengeRefetchQuery_0e6745b;
export { SideOrderRecordChallengeRefetchQuery_0e6745b };
