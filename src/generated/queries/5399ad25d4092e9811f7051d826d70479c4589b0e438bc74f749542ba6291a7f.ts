import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { DownloadImage, Image, SideOrderChipCategoryGroup, SideOrderChipUsageRate, SideOrderDroneAction, SideOrderEnemy, SideOrderPalette, SideOrderPaletteRecord, SideOrderRecord, SideOrderTryResult, SpecialWeapon, SubWeapon, WallpaperReward, Weapon } from '../../types.js';

/**
 * 5399ad25d4092e9811f7051d826d70479c4589b0e438bc74f749542ba6291a7f SideOrderRecordPaletteRefetchQuery
 *
 * query SideOrderRecordPaletteRefetchQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
interface SideOrderRecordPaletteRefetchQuery_5399ad2 {
    sideOrderRecord: /** SideOrderRecord */ OperationFieldType<'SideOrderRecordPaletteRefetchQuery', 'sideOrderRecord', {
        palettes: /** SideOrderPaletteRecord */ LinkedFieldType<SideOrderRecord, 'palettes', {
            clearCount: SideOrderPaletteRecord['clearCount'];
            clearOrder: SideOrderPaletteRecord['clearOrder'];
            fastestTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderPaletteRecord, 'fastestTryResult', {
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
            }, false>;
            highestFloor: SideOrderPaletteRecord['highestFloor'];
            palette: /** SideOrderPalette */ LinkedFieldType<SideOrderPaletteRecord, 'palette', {
                id: SideOrderPalette['id'];
                image: /** Image */ LinkedFieldType<SideOrderPalette, 'image', {
                    url: Image['url'];
                }, false>;
                name: SideOrderPalette['name'];
            }, false>;
            reward: /** WallpaperReward */ LinkedFieldType<SideOrderPaletteRecord, 'reward', {
                id: WallpaperReward['id'];
                downloadImages: /** DownloadImage */ LinkedFieldType<WallpaperReward, 'downloadImages', {
                    url: DownloadImage['url'];
                    variant: DownloadImage['variant'];
                }, true>;
                name: WallpaperReward['name'];
                sampleImage: /** Image */ LinkedFieldType<WallpaperReward, 'sampleImage', {
                    url: Image['url'];
                }, false>;
            }, false>;
        }, true>;
        reward: /** WallpaperReward */ LinkedFieldType<SideOrderRecord, 'reward', {
            id: WallpaperReward['id'];
            downloadImages: /** DownloadImage */ LinkedFieldType<WallpaperReward, 'downloadImages', {
                url: DownloadImage['url'];
                variant: DownloadImage['variant'];
            }, true>;
            name: WallpaperReward['name'];
            sampleImage: /** Image */ LinkedFieldType<WallpaperReward, 'sampleImage', {
                url: Image['url'];
            }, false>;
        }, false>;
    }>;
}

export default SideOrderRecordPaletteRefetchQuery_5399ad2;
export { SideOrderRecordPaletteRefetchQuery_5399ad2 };
