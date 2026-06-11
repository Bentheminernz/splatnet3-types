import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { CoopBigRunRecord, CoopBigRunRecordItem, CoopBigRunRecordItemConnection, CoopBigRunRecordItemEdge, CoopGrade, CoopRecord, CoopStage, CoopStageHighestRecord, CoopTeamContestRecord, Image, PageInfo } from '../../types.js';

/**
 * b43e1e3fcfd8aeca37a32009c2f85d89d74b20cb566b68a846d50a7e9a494685 CoopRecordRefetchQuery
 *
 * query CoopRecordRefetchQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
interface CoopRecordRefetchQuery_b43e1e3 {
    coopRecord: /** CoopRecord */ OperationFieldType<'CoopRecordRefetchQuery', 'coopRecord', {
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

export default CoopRecordRefetchQuery_b43e1e3;
export { CoopRecordRefetchQuery_b43e1e3 };
