import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, SideOrderChip, SideOrderChipCategory, SideOrderChipRecord, SideOrderChipRecordConnection, SideOrderRecord } from '../../types.js';

/**
 * 4da51aad1d800c62b3b637b4aee16285734db5a081b0287ee6347bea611697b6 SideOrderRecordColorChipQuery
 *
 * query SideOrderRecordColorChipQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
interface SideOrderRecordColorChipQuery_4da51aa {
    sideOrderRecord: /** SideOrderRecord */ OperationFieldType<'SideOrderRecordColorChipQuery', 'sideOrderRecord', {
        droneColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderRecord, 'colorChips', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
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
        }, false>;
        luckyColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderRecord, 'colorChips', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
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
        }, false>;
        moveColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderRecord, 'colorChips', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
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
        }, false>;
        powerColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderRecord, 'colorChips', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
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
        }, false>;
        rangeColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderRecord, 'colorChips', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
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
        }, false>;
        supportColorChips: /** SideOrderChipRecordConnection */ LinkedFieldType<SideOrderRecord, 'colorChips', {
            nodes: /** SideOrderChipRecord */ LinkedFieldType<SideOrderChipRecordConnection, 'nodes', {
                acquireCount: SideOrderChipRecord['acquireCount'];
                chip: /** SideOrderChip */ LinkedFieldType<SideOrderChipRecord, 'chip', {
                    id: SideOrderChip['id'];
                    chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                        id: SideOrderChipCategory['id'];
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
        }, false>;
    }>;
}

export default SideOrderRecordColorChipQuery_4da51aa;
export { SideOrderRecordColorChipQuery_4da51aa };
