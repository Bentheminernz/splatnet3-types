import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { CoopDefeatEnemyRecord, CoopEnemy, CoopRecord, Image } from '../../types.js';

/**
 * f79466b7aaf0a4a94332791074e3eba9e0b4941d8ca3098ca22ef851b260dc2c DefeatEnemyRecordRefetchQuery
 *
 * query DefeatEnemyRecordRefetchQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface DefeatEnemyRecordRefetchQuery_f79466b {
    coopRecord: /** CoopRecord */ OperationFieldType<'DefeatEnemyRecordRefetchQuery', 'coopRecord', {
        defeatBossRecords: /** CoopDefeatEnemyRecord */ LinkedFieldType<CoopRecord, 'defeatBossRecords', {
            defeatCount: CoopDefeatEnemyRecord['defeatCount'];
            enemy: /** CoopEnemy */ LinkedFieldType<CoopDefeatEnemyRecord, 'enemy', {
                id: CoopEnemy['id'];
                coopEnemyId: CoopEnemy['coopEnemyId'];
                image: /** Image */ LinkedFieldType<CoopEnemy, 'image', {
                    url: Image['url'];
                }, false>;
                name: CoopEnemy['name'];
            }, false>;
        }, true>;
        defeatEnemyRecords: /** CoopDefeatEnemyRecord */ LinkedFieldType<CoopRecord, 'defeatEnemyRecords', {
            defeatCount: CoopDefeatEnemyRecord['defeatCount'];
            enemy: /** CoopEnemy */ LinkedFieldType<CoopDefeatEnemyRecord, 'enemy', {
                id: CoopEnemy['id'];
                coopEnemyId: CoopEnemy['coopEnemyId'];
                image: /** Image */ LinkedFieldType<CoopEnemy, 'image', {
                    url: Image['url'];
                }, false>;
                name: CoopEnemy['name'];
            }, false>;
        }, true>;
    }>;
}

export default DefeatEnemyRecordRefetchQuery_f79466b;
export { DefeatEnemyRecordRefetchQuery_f79466b };
