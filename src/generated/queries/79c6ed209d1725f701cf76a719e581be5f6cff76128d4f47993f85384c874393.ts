import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, PageInfo, SideOrderChip, SideOrderChipCategory, SideOrderChipCategoryGroup, SideOrderChipConnection, SideOrderChipRecord, SideOrderChipRecordConnection, SideOrderDroneAction, SideOrderEnemy, SideOrderFeverChipCategoryGroup, SideOrderHack, SideOrderHackCategory, SideOrderHackSetting, SideOrderHackSettingConnection, SideOrderLastStage, SideOrderPalette, SideOrderStage, SideOrderSubGoal, SideOrderTroubleEvent, SideOrderTryPoint, SideOrderTryPointConnection, SideOrderTryPointEdge, SideOrderTryResult, SideOrderTryRule, SpecialWeapon, SubWeapon, Weapon } from '../../types.js';

/**
 * 79c6ed209d1725f701cf76a719e581be5f6cff76128d4f47993f85384c874393 SideOrderChallengeDetailQuery
 *
 * query SideOrderChallengeDetailQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface SideOrderChallengeDetailQuery_79c6ed2 {
    node: /** unknown type */ OperationFieldType<'SideOrderChallengeDetailQuery', 'node', ({
        __typename: string;
        id: UnknownScalarType | null;
    }) & (/** SideOrderTryResult */ {
        availableChipSlotCount: SideOrderTryResult['availableChipSlotCount'];
        bossHackLevel: SideOrderTryResult['hackCategoryLevel'];
        bossHackSettings: /** SideOrderHackSettingConnection */ LinkedFieldType<SideOrderTryResult, 'hackSettings', {
            nodes: /** SideOrderHackSetting */ LinkedFieldType<SideOrderHackSettingConnection, 'nodes', {
                currentLevel: SideOrderHackSetting['currentLevel'];
                hack: /** SideOrderHack */ LinkedFieldType<SideOrderHackSetting, 'hack', {
                    id: SideOrderHack['id'];
                    hackCategory: /** SideOrderHackCategory */ LinkedFieldType<SideOrderHack, 'hackCategory', {
                        id: SideOrderHackCategory['id'];
                        name: SideOrderHackCategory['name'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderHack, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxLevel: SideOrderHack['maxLevel'];
                    name: SideOrderHack['name'];
                }, false>;
            }, true>;
        }, false>;
        cause: SideOrderTryResult['cause'];
        chips: /** SideOrderChipConnection */ LinkedFieldType<SideOrderTryResult, 'chips', {
            nodes: /** SideOrderChip */ LinkedFieldType<SideOrderChipConnection, 'nodes', {
                id: SideOrderChip['id'];
                chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                    id: SideOrderChipCategory['id'];
                    image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                        url: Image['url'];
                    }, false>;
                }, false>;
                name: SideOrderChip['name'];
            }, true>;
        }, false>;
        clearTimeSec: SideOrderTryResult['clearTimeSec'];
        coin: SideOrderTryResult['coin'];
        droneColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderTryResult, 'chipRecords', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
                        categoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipCategory, 'categoryGroup', {
                            id: SideOrderChipCategoryGroup['id'];
                            group: SideOrderChipCategoryGroup['group'];
                            sideOrderChipCategoryGroupId: SideOrderChipCategoryGroup['sideOrderChipCategoryGroupId'];
                        }, false>;
                        image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                            url: Image['url'];
                        }, false>;
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderChip, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxAccumulateCount: SideOrderChip['maxAccumulateCount'];
                    name: SideOrderChip['name'];
                }, false>;
                currentAccumulateCount: SideOrderChipRecord['currentAccumulateCount'];
                highestAccumulateCount: SideOrderChipRecord['highestAccumulateCount'];
            }, true>;
            totalCount: SideOrderChipRecordConnection['totalCount'];
        }, false>;
        droneHackLevel: SideOrderTryResult['hackCategoryLevel'];
        droneHackSettings: /** SideOrderHackSettingConnection */ LinkedFieldType<SideOrderTryResult, 'hackSettings', {
            nodes: /** SideOrderHackSetting */ LinkedFieldType<SideOrderHackSettingConnection, 'nodes', {
                currentLevel: SideOrderHackSetting['currentLevel'];
                hack: /** SideOrderHack */ LinkedFieldType<SideOrderHackSetting, 'hack', {
                    id: SideOrderHack['id'];
                    hackCategory: /** SideOrderHackCategory */ LinkedFieldType<SideOrderHack, 'hackCategory', {
                        id: SideOrderHackCategory['id'];
                        name: SideOrderHackCategory['name'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderHack, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxLevel: SideOrderHack['maxLevel'];
                    name: SideOrderHack['name'];
                }, false>;
            }, true>;
        }, false>;
        enemy: /** SideOrderEnemy */ LinkedFieldType<SideOrderTryResult, 'enemy', {
            id: SideOrderEnemy['id'];
            image: /** Image */ LinkedFieldType<SideOrderEnemy, 'image', {
                url: Image['url'];
            }, false>;
            isPortal: SideOrderEnemy['isPortal'];
            name: SideOrderEnemy['name'];
        }, false>;
        firstBoss: /** SideOrderEnemy */ LinkedFieldType<SideOrderTryResult, 'firstBoss', {
            id: SideOrderEnemy['id'];
            image: /** Image */ LinkedFieldType<SideOrderEnemy, 'image', {
                url: Image['url'];
            }, false>;
            name: SideOrderEnemy['name'];
        }, false>;
        floor: SideOrderTryResult['floor'];
        gemHackLevel: SideOrderTryResult['hackCategoryLevel'];
        gemHackSettings: /** SideOrderHackSettingConnection */ LinkedFieldType<SideOrderTryResult, 'hackSettings', {
            nodes: /** SideOrderHackSetting */ LinkedFieldType<SideOrderHackSettingConnection, 'nodes', {
                currentLevel: SideOrderHackSetting['currentLevel'];
                hack: /** SideOrderHack */ LinkedFieldType<SideOrderHackSetting, 'hack', {
                    id: SideOrderHack['id'];
                    hackCategory: /** SideOrderHackCategory */ LinkedFieldType<SideOrderHack, 'hackCategory', {
                        id: SideOrderHackCategory['id'];
                        name: SideOrderHackCategory['name'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderHack, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxLevel: SideOrderHack['maxLevel'];
                    name: SideOrderHack['name'];
                }, false>;
            }, true>;
        }, false>;
        hackTotalLevel: SideOrderTryResult['hackTotalLevel'];
        ikuraHackLevel: SideOrderTryResult['hackCategoryLevel'];
        ikuraHackSettings: /** SideOrderHackSettingConnection */ LinkedFieldType<SideOrderTryResult, 'hackSettings', {
            nodes: /** SideOrderHackSetting */ LinkedFieldType<SideOrderHackSettingConnection, 'nodes', {
                currentLevel: SideOrderHackSetting['currentLevel'];
                hack: /** SideOrderHack */ LinkedFieldType<SideOrderHackSetting, 'hack', {
                    id: SideOrderHack['id'];
                    hackCategory: /** SideOrderHackCategory */ LinkedFieldType<SideOrderHack, 'hackCategory', {
                        id: SideOrderHackCategory['id'];
                        name: SideOrderHackCategory['name'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderHack, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxLevel: SideOrderHack['maxLevel'];
                    name: SideOrderHack['name'];
                }, false>;
            }, true>;
        }, false>;
        lastStage: /** SideOrderLastStage */ LinkedFieldType<SideOrderTryResult, 'lastStage', {
            boss: /** SideOrderEnemy */ LinkedFieldType<SideOrderLastStage, 'boss', {
                id: SideOrderEnemy['id'];
                name: SideOrderEnemy['name'];
            }, false>;
            difficulty: SideOrderLastStage['difficulty'];
            feverChipCategoryGroup: /** SideOrderFeverChipCategoryGroup */ LinkedFieldType<SideOrderLastStage, 'feverChipCategoryGroup', {
                id: SideOrderFeverChipCategoryGroup['id'];
                name: SideOrderFeverChipCategoryGroup['name'];
            }, false>;
            rule: /** SideOrderTryRule */ LinkedFieldType<SideOrderLastStage, 'rule', {
                id: SideOrderTryRule['id'];
                image: /** Image */ LinkedFieldType<SideOrderTryRule, 'image', {
                    url: Image['url'];
                }, false>;
                name: SideOrderTryRule['name'];
            }, false>;
            stage: /** SideOrderStage */ LinkedFieldType<SideOrderLastStage, 'stage', {
                id: SideOrderStage['id'];
                name: SideOrderStage['name'];
            }, false>;
            subGoal: /** SideOrderSubGoal */ LinkedFieldType<SideOrderLastStage, 'subGoal', {
                id: SideOrderSubGoal['id'];
                name: SideOrderSubGoal['name'];
            }, false>;
            troubleEvent: /** SideOrderTroubleEvent */ LinkedFieldType<SideOrderLastStage, 'troubleEvent', {
                id: SideOrderTroubleEvent['id'];
                name: SideOrderTroubleEvent['name'];
            }, false>;
        }, false>;
        luckyColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderTryResult, 'chipRecords', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
                        categoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipCategory, 'categoryGroup', {
                            id: SideOrderChipCategoryGroup['id'];
                            group: SideOrderChipCategoryGroup['group'];
                            sideOrderChipCategoryGroupId: SideOrderChipCategoryGroup['sideOrderChipCategoryGroupId'];
                        }, false>;
                        image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                            url: Image['url'];
                        }, false>;
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderChip, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxAccumulateCount: SideOrderChip['maxAccumulateCount'];
                    name: SideOrderChip['name'];
                }, false>;
                currentAccumulateCount: SideOrderChipRecord['currentAccumulateCount'];
                highestAccumulateCount: SideOrderChipRecord['highestAccumulateCount'];
            }, true>;
            totalCount: SideOrderChipRecordConnection['totalCount'];
        }, false>;
        moveColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderTryResult, 'chipRecords', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
                        categoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipCategory, 'categoryGroup', {
                            id: SideOrderChipCategoryGroup['id'];
                            group: SideOrderChipCategoryGroup['group'];
                            sideOrderChipCategoryGroupId: SideOrderChipCategoryGroup['sideOrderChipCategoryGroupId'];
                        }, false>;
                        image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                            url: Image['url'];
                        }, false>;
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderChip, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxAccumulateCount: SideOrderChip['maxAccumulateCount'];
                    name: SideOrderChip['name'];
                }, false>;
                currentAccumulateCount: SideOrderChipRecord['currentAccumulateCount'];
                highestAccumulateCount: SideOrderChipRecord['highestAccumulateCount'];
            }, true>;
            totalCount: SideOrderChipRecordConnection['totalCount'];
        }, false>;
        nextTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderTryResult, 'nextTryResult', {
            id: SideOrderTryResult['id'];
        }, false>;
        paidCoin: SideOrderTryResult['paidCoin'];
        palette: /** SideOrderPalette */ LinkedFieldType<SideOrderTryResult, 'palette', {
            id: SideOrderPalette['id'];
            image: /** Image */ LinkedFieldType<SideOrderPalette, 'image', {
                url: Image['url'];
            }, false>;
            isHachi: SideOrderPalette['isHachi'];
            name: SideOrderPalette['name'];
            sideOrderPaletteId: SideOrderPalette['sideOrderPaletteId'];
            weapon: /** Weapon */ LinkedFieldType<SideOrderPalette, 'weapon', {
                id: Weapon['id'];
                image: /** Image */ LinkedFieldType<Weapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: Weapon['name'];
            }, false>;
        }, false>;
        paletteKeyStatus: SideOrderTryResult['paletteKeyStatus'];
        pearl: SideOrderTryResult['pearl'];
        pearlRate: SideOrderTryResult['pearlRate'];
        playedTime: SideOrderTryResult['playedTime'];
        playerHackLevel: SideOrderTryResult['hackCategoryLevel'];
        playerHackSettings: /** SideOrderHackSettingConnection */ LinkedFieldType<SideOrderTryResult, 'hackSettings', {
            nodes: /** SideOrderHackSetting */ LinkedFieldType<SideOrderHackSettingConnection, 'nodes', {
                currentLevel: SideOrderHackSetting['currentLevel'];
                hack: /** SideOrderHack */ LinkedFieldType<SideOrderHackSetting, 'hack', {
                    id: SideOrderHack['id'];
                    hackCategory: /** SideOrderHackCategory */ LinkedFieldType<SideOrderHack, 'hackCategory', {
                        id: SideOrderHackCategory['id'];
                        name: SideOrderHackCategory['name'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderHack, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxLevel: SideOrderHack['maxLevel'];
                    name: SideOrderHack['name'];
                }, false>;
            }, true>;
        }, false>;
        points: /** SideOrderTryPointConnection */ LinkedFieldType<SideOrderTryResult, 'points', {
            edges: /** SideOrderTryPointEdge */ LinkedFieldType<SideOrderTryPointConnection, 'edges', {
                cursor: SideOrderTryPointEdge['cursor'];
                node: /** SideOrderTryPoint */ LinkedFieldType<SideOrderTryPointEdge, 'node', {
                    __typename: 'SideOrderTryPoint';
                    chip: /** SideOrderChip */ LinkedFieldType<SideOrderTryPoint, 'chip', {
                        id: SideOrderChip['id'];
                        chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                            id: SideOrderChipCategory['id'];
                            image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                                url: Image['url'];
                            }, false>;
                        }, false>;
                        name: SideOrderChip['name'];
                    }, false>;
                    chipIndex: SideOrderTryPoint['chipIndex'];
                    kind: SideOrderTryPoint['kind'];
                    point: SideOrderTryPoint['point'];
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<SideOrderTryPointConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
        powerColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderTryResult, 'chipRecords', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
                        categoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipCategory, 'categoryGroup', {
                            id: SideOrderChipCategoryGroup['id'];
                            group: SideOrderChipCategoryGroup['group'];
                            sideOrderChipCategoryGroupId: SideOrderChipCategoryGroup['sideOrderChipCategoryGroupId'];
                        }, false>;
                        image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                            url: Image['url'];
                        }, false>;
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderChip, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxAccumulateCount: SideOrderChip['maxAccumulateCount'];
                    name: SideOrderChip['name'];
                }, false>;
                currentAccumulateCount: SideOrderChipRecord['currentAccumulateCount'];
                highestAccumulateCount: SideOrderChipRecord['highestAccumulateCount'];
            }, true>;
            totalCount: SideOrderChipRecordConnection['totalCount'];
        }, false>;
        previousTryResult: /** SideOrderTryResult */ LinkedFieldType<SideOrderTryResult, 'previousTryResult', {
            id: SideOrderTryResult['id'];
        }, false>;
        randomHackLevel: SideOrderTryResult['hackCategoryLevel'];
        randomHackSettings: /** SideOrderHackSettingConnection */ LinkedFieldType<SideOrderTryResult, 'hackSettings', {
            nodes: /** SideOrderHackSetting */ LinkedFieldType<SideOrderHackSettingConnection, 'nodes', {
                currentLevel: SideOrderHackSetting['currentLevel'];
                hack: /** SideOrderHack */ LinkedFieldType<SideOrderHackSetting, 'hack', {
                    id: SideOrderHack['id'];
                    hackCategory: /** SideOrderHackCategory */ LinkedFieldType<SideOrderHack, 'hackCategory', {
                        id: SideOrderHackCategory['id'];
                        name: SideOrderHackCategory['name'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderHack, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxLevel: SideOrderHack['maxLevel'];
                    name: SideOrderHack['name'];
                }, false>;
            }, true>;
        }, false>;
        rangeColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderTryResult, 'chipRecords', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
                        categoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipCategory, 'categoryGroup', {
                            id: SideOrderChipCategoryGroup['id'];
                            group: SideOrderChipCategoryGroup['group'];
                            sideOrderChipCategoryGroupId: SideOrderChipCategoryGroup['sideOrderChipCategoryGroupId'];
                        }, false>;
                        image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                            url: Image['url'];
                        }, false>;
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderChip, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxAccumulateCount: SideOrderChip['maxAccumulateCount'];
                    name: SideOrderChip['name'];
                }, false>;
                currentAccumulateCount: SideOrderChipRecord['currentAccumulateCount'];
                highestAccumulateCount: SideOrderChipRecord['highestAccumulateCount'];
            }, true>;
            totalCount: SideOrderChipRecordConnection['totalCount'];
        }, false>;
        result: SideOrderTryResult['result'];
        retry: SideOrderTryResult['retry'];
        score: SideOrderTryResult['score'];
        secondBoss: /** SideOrderEnemy */ LinkedFieldType<SideOrderTryResult, 'secondBoss', {
            id: SideOrderEnemy['id'];
            image: /** Image */ LinkedFieldType<SideOrderEnemy, 'image', {
                url: Image['url'];
            }, false>;
            name: SideOrderEnemy['name'];
        }, false>;
        shopHackLevel: SideOrderTryResult['hackCategoryLevel'];
        shopHackSettings: /** SideOrderHackSettingConnection */ LinkedFieldType<SideOrderTryResult, 'hackSettings', {
            nodes: /** SideOrderHackSetting */ LinkedFieldType<SideOrderHackSettingConnection, 'nodes', {
                currentLevel: SideOrderHackSetting['currentLevel'];
                hack: /** SideOrderHack */ LinkedFieldType<SideOrderHackSetting, 'hack', {
                    id: SideOrderHack['id'];
                    hackCategory: /** SideOrderHackCategory */ LinkedFieldType<SideOrderHack, 'hackCategory', {
                        id: SideOrderHackCategory['id'];
                        name: SideOrderHackCategory['name'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderHack, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxLevel: SideOrderHack['maxLevel'];
                    name: SideOrderHack['name'];
                }, false>;
            }, true>;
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
        supportColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderTryResult, 'chipRecords', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
                        categoryGroup: /** SideOrderChipCategoryGroup */ LinkedFieldType<SideOrderChipCategory, 'categoryGroup', {
                            id: SideOrderChipCategoryGroup['id'];
                            group: SideOrderChipCategoryGroup['group'];
                            sideOrderChipCategoryGroupId: SideOrderChipCategoryGroup['sideOrderChipCategoryGroupId'];
                        }, false>;
                        image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                            url: Image['url'];
                        }, false>;
                    }, false>;
                    image: /** Image */ LinkedFieldType<SideOrderChip, 'image', {
                        url: Image['url'];
                    }, false>;
                    maxAccumulateCount: SideOrderChip['maxAccumulateCount'];
                    name: SideOrderChip['name'];
                }, false>;
                currentAccumulateCount: SideOrderChipRecord['currentAccumulateCount'];
                highestAccumulateCount: SideOrderChipRecord['highestAccumulateCount'];
            }, true>;
            totalCount: SideOrderChipRecordConnection['totalCount'];
        }, false>;
    }) & (/** LinkedHandle */ {}) & ({
        __typename: 'SideOrderTryResult';
    })>;
}

export default SideOrderChallengeDetailQuery_79c6ed2;
export { SideOrderChallengeDetailQuery_79c6ed2 };
