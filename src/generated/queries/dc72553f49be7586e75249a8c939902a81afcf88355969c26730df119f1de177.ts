import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, SideOrderChip, SideOrderChipCategory, SideOrderChipRecord, SideOrderChipRecordConnection, SideOrderRecord } from '../../types.js';

/**
 * dc72553f49be7586e75249a8c939902a81afcf88355969c26730df119f1de177 SideOrderRecordColorChipRefetchQuery
 *
 * query SideOrderRecordColorChipRefetchQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface SideOrderRecordColorChipRefetchQuery_dc72553 {
    sideOrderRecord: /** SideOrderRecord */ OperationFieldType<'SideOrderRecordColorChipRefetchQuery', 'sideOrderRecord', {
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

export default SideOrderRecordColorChipRefetchQuery_dc72553;
export { SideOrderRecordColorChipRefetchQuery_dc72553 };
