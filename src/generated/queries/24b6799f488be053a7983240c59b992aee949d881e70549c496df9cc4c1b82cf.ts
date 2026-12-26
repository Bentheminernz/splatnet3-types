import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { BestNineRanking, BestNineRankingSeason, BestNineRankingSeasonConnection, BestNineRankingSeasonEdge, PageInfo } from '../../types.js';

/**
 * 24b6799f488be053a7983240c59b992aee949d881e70549c496df9cc4c1b82cf WeaponRanking_PastSeasonRankings_PaginationQuery
 *
 * query WeaponRanking_PastSeasonRankings_PaginationQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
interface WeaponRanking_PastSeasonRankings_PaginationQuery_24b6799 {
    bestNineRanking: /** BestNineRanking */ OperationFieldType<'WeaponRanking_PastSeasonRankings_PaginationQuery', 'bestNineRanking', ({
        pastSeasons: /** BestNineRankingSeasonConnection */ LinkedFieldType<BestNineRanking, 'pastSeasons', {
            edges: /** BestNineRankingSeasonEdge */ LinkedFieldType<BestNineRankingSeasonConnection, 'edges', {
                cursor: BestNineRankingSeasonEdge['cursor'];
                node: /** BestNineRankingSeason */ LinkedFieldType<BestNineRankingSeasonEdge, 'node', {
                    __typename: 'BestNineRankingSeason';
                    id: BestNineRankingSeason['id'];
                    endTime: BestNineRankingSeason['endTime'];
                    name: BestNineRankingSeason['name'];
                    startTime: BestNineRankingSeason['startTime'];
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<BestNineRankingSeasonConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
    }) & (/** LinkedHandle */ {})>;
}

export default WeaponRanking_PastSeasonRankings_PaginationQuery_24b6799;
export { WeaponRanking_PastSeasonRankings_PaginationQuery_24b6799 };
