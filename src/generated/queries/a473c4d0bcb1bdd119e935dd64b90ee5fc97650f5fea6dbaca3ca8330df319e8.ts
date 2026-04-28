import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { CoopBigRunRecord, CoopBigRunRecordItem, CoopBigRunRecordItemConnection, CoopBigRunRecordItemEdge, CoopDefeatEnemyRecord, CoopEnemy, CoopGrade, CoopRecord, CoopStage, CoopStageHighestRecord, CoopTeamContestRecord, Image, PageInfo } from '../../types.js';

/**
 * a473c4d0bcb1bdd119e935dd64b90ee5fc97650f5fea6dbaca3ca8330df319e8 CoopRecordPlayHistoryRefetchQuery
 *
 * query CoopRecordPlayHistoryRefetchQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface CoopRecordPlayHistoryRefetchQuery_a473c4d {
    coopRecord: /** CoopRecord */ OperationFieldType<'CoopRecordPlayHistoryRefetchQuery', 'coopRecord', {
        bigRunRecord: /** CoopBigRunRecord */ LinkedFieldType<CoopRecord, 'bigRunRecord', ({
            records: /** CoopBigRunRecordItemConnection */ LinkedFieldType<CoopBigRunRecord, 'records', {
                edges: /** CoopBigRunRecordItemEdge */ LinkedFieldType<CoopBigRunRecordItemConnection, 'edges', {
                    cursor: CoopBigRunRecordItemEdge['cursor'];
                    node: /** CoopBigRunRecordItem */ LinkedFieldType<CoopBigRunRecordItemEdge, 'node', {
                        __typename: 'CoopBigRunRecordItem';
                        coopStage: /** CoopStage */ LinkedFieldType<CoopBigRunRecordItem, 'coopStage', {
                            id: CoopStage['id'];
                            image: /** Image */ LinkedFieldType<CoopStage, 'image', {
                                url: Image['url'];
                            }, false>;
                            name: CoopStage['name'];
                        }, false>;
                        endTime: CoopBigRunRecordItem['endTime'];
                        highestGrade: /** CoopGrade */ LinkedFieldType<CoopBigRunRecordItem, 'highestGrade', {
                            id: CoopGrade['id'];
                            name: CoopGrade['name'];
                        }, false>;
                        highestGradePoint: CoopBigRunRecordItem['highestGradePoint'];
                        highestJobScore: CoopBigRunRecordItem['highestJobScore'];
                        rankPercentile: CoopBigRunRecordItem['rankPercentile'];
                        startTime: CoopBigRunRecordItem['startTime'];
                        trophy: CoopBigRunRecordItem['trophy'];
                    }, false>;
                }, true>;
                pageInfo: /** PageInfo */ LinkedFieldType<CoopBigRunRecordItemConnection, 'pageInfo', {
                    endCursor: PageInfo['endCursor'];
                    hasNextPage: PageInfo['hasNextPage'];
                }, false>;
            }, false>;
        }) & (/** LinkedHandle */ {}), false>;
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
        stageHighestRecords: /** CoopStageHighestRecord */ LinkedFieldType<CoopRecord, 'stageHighestRecords', {
            coopStage: /** CoopStage */ LinkedFieldType<CoopStageHighestRecord, 'coopStage', {
                id: CoopStage['id'];
                coopStageId: CoopStage['coopStageId'];
                image: /** Image */ LinkedFieldType<CoopStage, 'image', {
                    url: Image['url'];
                }, false>;
                name: CoopStage['name'];
            }, false>;
            grade: /** CoopGrade */ LinkedFieldType<CoopStageHighestRecord, 'grade', {
                id: CoopGrade['id'];
                name: CoopGrade['name'];
            }, false>;
            gradePoint: CoopStageHighestRecord['gradePoint'];
        }, true>;
        teamContestRecord: /** CoopTeamContestRecord */ LinkedFieldType<CoopRecord, 'teamContestRecord', {
            attend: CoopTeamContestRecord['attend'];
            bronze: CoopTeamContestRecord['bronze'];
            gold: CoopTeamContestRecord['gold'];
            silver: CoopTeamContestRecord['silver'];
        }, false>;
    }>;
}

export default CoopRecordPlayHistoryRefetchQuery_a473c4d;
export { CoopRecordPlayHistoryRefetchQuery_a473c4d };
