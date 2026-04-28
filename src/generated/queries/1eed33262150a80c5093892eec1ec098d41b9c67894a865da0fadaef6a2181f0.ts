import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, SideOrderDefeatEnemyRecord, SideOrderEnemy, SideOrderRecord } from '../../types.js';

/**
 * 1eed33262150a80c5093892eec1ec098d41b9c67894a865da0fadaef6a2181f0 SideOrderRecordEnemyQuery
 *
 * query SideOrderRecordEnemyQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface SideOrderRecordEnemyQuery_1eed332 {
    sideOrderRecord: /** SideOrderRecord */ OperationFieldType<'SideOrderRecordEnemyQuery', 'sideOrderRecord', {
        __typename: 'SideOrderRecord';
        defeatEnemyRecords: /** SideOrderDefeatEnemyRecord */ LinkedFieldType<SideOrderRecord, 'defeatEnemyRecords', {
            defeatCount: SideOrderDefeatEnemyRecord['defeatCount'];
            enemy: /** SideOrderEnemy */ LinkedFieldType<SideOrderDefeatEnemyRecord, 'enemy', {
                id: SideOrderEnemy['id'];
                image: /** Image */ LinkedFieldType<SideOrderEnemy, 'image', {
                    url: Image['url'];
                }, false>;
                name: SideOrderEnemy['name'];
            }, false>;
        }, true>;
    }>;
}

export default SideOrderRecordEnemyQuery_1eed332;
export { SideOrderRecordEnemyQuery_1eed332 };
