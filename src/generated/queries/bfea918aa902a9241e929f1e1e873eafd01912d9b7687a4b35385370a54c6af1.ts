import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, SideOrderDefeatEnemyRecord, SideOrderEnemy, SideOrderRecord } from '../../types.js';

/**
 * bfea918aa902a9241e929f1e1e873eafd01912d9b7687a4b35385370a54c6af1 SideOrderRecordEnemyRefetchQuery
 *
 * query SideOrderRecordEnemyRefetchQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface SideOrderRecordEnemyRefetchQuery_bfea918 {
    sideOrderRecord: /** SideOrderRecord */ OperationFieldType<'SideOrderRecordEnemyRefetchQuery', 'sideOrderRecord', {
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

export default SideOrderRecordEnemyRefetchQuery_bfea918;
export { SideOrderRecordEnemyRefetchQuery_bfea918 };
